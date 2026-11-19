import type { Experience } from '../types';
import Section from './Section';

export default function ExperienceTimeline({ items }: { items: Experience[] }) {
  return (
    <Section id="experience" eyebrow="04" title="Experience">
      <ol className="timeline">
        {items.map((job) => (
          <li key={`${job.company}-${job.role}`} className="timeline-item">
            <div className="timeline-meta">
              {job.period && <span className="mono">{job.period}</span>}
              {job.location && <span className="muted">{job.location}</span>}
            </div>
            <div>
              <h3>
                {job.role} <span className="accent">@ {job.company}</span>
              </h3>
              <ul className="bullets">
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
