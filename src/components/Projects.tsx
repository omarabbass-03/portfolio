import type { Project } from '../types';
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
      <ul className="tag-list tag-list--mono">
        {project.tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </article>
  );
}

export default function Projects({ projects }: { projects: Project[] }) {
  const sorted = [...projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  return (
    <Section id="projects" eyebrow="03" title="Projects">
      <div className="grid grid--3">
        {sorted.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </Section>
  );
}
