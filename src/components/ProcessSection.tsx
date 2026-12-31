import React from 'react';
import { Language } from '../types';
import { translations } from '../data/i18n';
import './ProcessSection.css';

interface ProcessSectionProps {
  lang: Language;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ lang }) => {
  const t = translations[lang].process;

  return (
    <section className="process-band" aria-label={t.sectionLabel}>
      <div className="container">
        <div className="process-head reveal">
          <div>
            <div className="process-eyebrow">{t.sectionLabel}</div>
            <h2 className="process-title">{t.title}</h2>
          </div>
          <p className="process-manifesto">“{t.manifesto}”</p>
        </div>

        <div className="process-grid">
          {t.steps.map((step, idx) => (
            <article
              key={step.num}
              className={`process-step reveal reveal-delay-${(idx % 3) + 1}`}
            >
              <div className="process-step__num">{step.num}</div>
              <h3 className="process-step__title">{step.title}</h3>
              <p className="process-step__desc">{step.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
