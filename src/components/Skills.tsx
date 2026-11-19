import type { SkillGroup } from '../types';
import Section from './Section';

export default function Skills({ groups }: { groups: SkillGroup[] }) {
  return (
    <Section id="skills" eyebrow="02" title="Skills">
      <div className="grid grid--3">
        {groups.map((group) => (
          <div key={group.category} className="card">
            <h3>{group.category}</h3>
            <ul className="tag-list">
              {group.items.map((item) => (
                <li key={item} className="tag">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
