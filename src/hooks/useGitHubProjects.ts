import { useEffect, useState } from 'react';
import type { Project } from '../types';
import { fetchGitHubProjects } from '../lib/github';

type Status = 'loading' | 'ready' | 'error';

export function useGitHubProjects(username: string, hideTopic: string, excludeUrls: string[]) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [status, setStatus] = useState<Status>('loading');

  // Stable dependency so a new array instance each render doesn't refetch.
  const excludeKey = excludeUrls.join('|');

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');

    fetchGitHubProjects(username, { hideTopic, excludeUrls: excludeKey ? excludeKey.split('|') : [] }, controller.signal)
      .then((result) => {
        setProjects(result);
        setStatus('ready');
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        console.warn('Could not load GitHub projects:', err);
        setStatus('error');
      });

    return () => controller.abort();
  }, [username, hideTopic, excludeKey]);

  return { projects, status };
}
