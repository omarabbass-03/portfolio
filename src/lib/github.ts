import type { Project } from '../types';

/** The subset of GitHub's repo payload we use. */
interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  fork: boolean;
  archived: boolean;
  has_pages: boolean;
  pushed_at: string;
}

export interface RepoFilter {
  /** Repos with this topic are hidden (add it on GitHub, no redeploy needed). */
  hideTopic: string;
  /** Repo URLs already shown as hand-written project cards. */
  excludeUrls: string[];
}

const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour — stays well under GitHub's 60 req/hour anonymous limit

/** "Employees-MS" -> "Employees MS" */
function prettifyName(name: string): string {
  return name.replace(/[-_]+/g, ' ').trim();
}

function normalizeUrl(url: string): string {
  const trimmed = url.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

/**
 * Live link priority:
 *  1. The repo's "Website" field on GitHub (e.g. a Vercel deployment)
 *  2. GitHub Pages, if enabled
 */
function liveUrlFor(repo: GitHubRepo, username: string): string | undefined {
  if (repo.homepage?.trim()) return normalizeUrl(repo.homepage);
  if (repo.has_pages) {
    const userSite = `${username}.github.io`.toLowerCase();
    return repo.name.toLowerCase() === userSite
      ? `https://${userSite}/`
      : `https://${username}.github.io/${repo.name}/`;
  }
  return undefined;
}

function toProject(repo: GitHubRepo, username: string, hideTopic: string): Project {
  const tech = [repo.language, ...(repo.topics ?? []).filter((t) => t !== hideTopic)].filter(
    (t): t is string => Boolean(t),
  );
  return {
    title: prettifyName(repo.name),
    description: repo.description?.trim() || 'No description yet.',
    tech: [...new Set(tech)].slice(0, 5),
    repoUrl: repo.html_url,
    liveUrl: liveUrlFor(repo, username),
  };
}

function readCache(key: string): GitHubRepo[] | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const { at, data } = JSON.parse(raw) as { at: number; data: GitHubRepo[] };
    return Date.now() - at < CACHE_TTL_MS ? data : null;
  } catch {
    return null;
  }
}

function writeCache(key: string, data: GitHubRepo[]) {
  try {
    localStorage.setItem(key, JSON.stringify({ at: Date.now(), data }));
  } catch {
    /* storage full or unavailable — caching is optional */
  }
}

async function fetchRawRepos(username: string, signal: AbortSignal): Promise<GitHubRepo[]> {
  const key = `gh-repos:${username}`;
  const cached = readCache(key);
  if (cached) return cached;

  const res = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed`,
    { signal, headers: { Accept: 'application/vnd.github+json' } },
  );
  if (!res.ok) throw new Error(`GitHub API responded ${res.status}`);

  const data = (await res.json()) as GitHubRepo[];
  writeCache(key, data);
  return data;
}

/** Public, non-fork, non-archived repos as portfolio projects, most recently pushed first. */
export async function fetchGitHubProjects(
  username: string,
  filter: RepoFilter,
  signal: AbortSignal,
): Promise<Project[]> {
  const repos = await fetchRawRepos(username, signal);
  const excluded = new Set(filter.excludeUrls.map((u) => u.toLowerCase().replace(/\/$/, '')));

  return repos
    .filter(
      (r) =>
        !r.fork &&
        !r.archived &&
        r.name.toLowerCase() !== username.toLowerCase() && // profile README repo
        !(r.topics ?? []).includes(filter.hideTopic) &&
        !excluded.has(r.html_url.toLowerCase()),
    )
    .sort((a, b) => Date.parse(b.pushed_at) - Date.parse(a.pushed_at))
    .map((r) => toProject(r, username, filter.hideTopic));
}
