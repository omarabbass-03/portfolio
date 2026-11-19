import type { SocialLink } from '../types';
import Section from './Section';
import Icon from './Icon';

interface ContactProps {
  email: string;
  socials: SocialLink[];
}

export default function Contact({ email, socials }: ContactProps) {
  return (
    <Section id="contact" eyebrow="06" title="Get in touch">
      <div className="contact">
        <p>
          I'm open to software development roles and internships in Poland or remote. Whether you have an
          opportunity, a project idea or just want to say hi, my inbox is always open.
        </p>
        <a href={`mailto:${email}`} className="button button--primary">
          <Icon name="email" /> Say hello
        </a>
        <ul className="social-list social-list--center">
          {socials.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} className="icon-button">
                <Icon name={s.icon} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
