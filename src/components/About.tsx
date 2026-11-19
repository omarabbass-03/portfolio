import Section from './Section';

interface AboutProps {
  paragraphs: string[];
  location: string;
  languages: string[];
}

export default function About({ paragraphs, location, languages }: AboutProps) {
  return (
    <Section id="about" eyebrow="01" title="About me">
      <div className="about">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <ul className="about-facts muted">
          <li>📍 {location}</li>
          <li>🗣️ {languages.join(' · ')}</li>
        </ul>
      </div>
    </Section>
  );
}
