import type { Course, Degree } from '../types';
import Section from './Section';

interface EducationProps {
  degrees: Degree[];
  courses: Course[];
}

export default function Education({ degrees, courses }: EducationProps) {
  return (
    <Section id="education" eyebrow="05" title="Education">
      <div className="grid grid--2">
        {degrees.map((d) => (
          <div key={d.degree} className="card">
            <p className="mono accent">{d.period}</p>
            <h3>{d.degree}</h3>
            <p className="muted edu-school">
              {d.school}
              {d.location && ` · ${d.location}`}
            </p>
          </div>
        ))}
      </div>

      <h3 className="subheading">Training &amp; courses</h3>
      <ul className="course-list">
        {courses.map((c) => (
          <li key={c.title} className="course">
            <div className="course-head">
              <span className="course-title">{c.title}</span>
              <span className="muted">— {c.provider}</span>
              {c.period && <span className="mono muted course-period">{c.period}</span>}
            </div>
            {c.details && <p className="muted course-details">{c.details}</p>}
          </li>
        ))}
      </ul>
    </Section>
  );
}
