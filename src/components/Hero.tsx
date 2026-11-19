import type { Profile } from '../types';
import Icon from './Icon';

export default function Hero({ profile }: { profile: Profile }) {
  return (
    <section id="top" className="hero">
      <div className="container">
        <p className="eyebrow">Hi, my name is</p>
        <h1 className="hero-name">{profile.name}.</h1>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-tagline">{profile.tagline}</p>

        <div className="hero-actions">
          <a href="#projects" className="button button--primary">
            View my work
          </a>
          <a href="#contact" className="button button--ghost">
            Get in touch
          </a>
          {profile.resumeUrl && (
            <a href={profile.resumeUrl} className="button button--ghost" target="_blank" rel="noreferrer">
              Résumé
            </a>
          )}
        </div>

        <ul className="social-list">
          {profile.socials.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} className="icon-button">
                <Icon name={s.icon} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
