import type { GitHubConfig, Project } from '../types';
import { useGitHubProjects } from '../hooks/useGitHubProjects';
import Section from './Section';
import Icon from './Icon';

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`card project-card ${project.featured ? 'project-card--featured' : ''}`}>
      <div className="project-card-top">
        {project.featured && <span className="badge">Featured</span>}
        <div className="project-links">
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} source code`}>
              <Icon name="github" />
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} live site`}>
              <Icon name="external" />
            </a>
          )}
        </div>
      </div>
      <h3>{project.title}</h3>
      {project.subtitle && <p className="mono accent project-subtitle">{project.subtitle}</p>}
      <p>{project.description}</p>
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="live-link">
          View live site <Icon name="external" size={14} />
        </a>
      )}
      <ul className="tag-list tag-list--mono">
        {project.tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </article>
  );
}

interface ProjectsProps {
  /** Hand-written projects, shown first. */
  projects: Project[];
  github: GitHubConfig;
}

export default function Projects({ projects, github }: ProjectsProps) {
  const curated = [...projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  const excludeUrls = curated.flatMap((p) => (p.repoUrl ? [p.repoUrl] : []));
  const { projects: repos, status } = useGitHubProjects(github.username, github.hideTopic, excludeUrls);
  const profileUrl = `https://github.com/${github.username}`;

  return (
    <Section id="projects" eyebrow="03" title="Projects">
      <div className="grid grid--3">
        {curated.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
        {repos.map((p) => (
          <ProjectCard key={p.repoUrl} project={p} />
        ))}
        {status === 'loading' &&
          [0, 1, 2].map((i) => <div key={i} className="card project-card project-card--skeleton" aria-hidden="true" />)}
      </div>

      <p className="projects-footer muted" aria-live="polite">
        {status === 'error' ? "Couldn't load the latest projects from GitHub. " : null}
        <a href={profileUrl} target="_blank" rel="noreferrer" className="accent">
          See everything on GitHub →
        </a>
      </p>
    </Section>
  );
}
