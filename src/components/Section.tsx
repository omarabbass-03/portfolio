import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title: string;
  eyebrow?: string;
  children: ReactNode;
}

export default function Section({ id, title, eyebrow, children }: SectionProps) {
  return (
    <section id={id} className="section">
      <div className="container">
        <header className="section-header">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2>{title}</h2>
        </header>
        {children}
      </div>
    </section>
  );
}
