import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/i18n';
import './About.css';

interface AboutProps {
  lang: Language;
}

export const About: React.FC<AboutProps> = ({ lang }) => {
  const t = translations[lang].about;

  return (
    <section id="about" className="about-section">
      <div className="about-section__grid">
        <div className="about-section__left reveal">
          <div className="about-section__inner">
            <div className="section-eyebrow">{t.sectionLabel}</div>
            <h2 className="about-section__heading">{t.title}</h2>

            <div className="about-section__copy">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
              <p>{t.p3}</p>
            </div>

            <blockquote className="about-section__quote">{t.script}</blockquote>

            <div className="about-section__stats">
              {t.stats.map((item) => (
                <div key={item.label} className="about-stat">
                  <span className="about-stat__val">{item.value}</span>
                  <span className="about-stat__label">{item.label}</span>
                </div>
              ))}
            </div>

            <a href="#booking" className="about-section__cta">
              <span>{t.cta}</span>
              <ArrowRight size={16} strokeWidth={1.6} />
            </a>
          </div>
        </div>

        <div className="about-section__right">
          <div className="about-portrait-frame reveal-mask">
            <img
              src="/images/about-anna.webp"
              alt={t.portraitAlt}
              loading="lazy"
              decoding="async"
              className="about-portrait-img"
            />
            <div className="about-portrait-plaque">
              <div className="about-portrait-plaque__name">{t.badgeTitle}</div>
              <div className="about-portrait-plaque__role">{t.badgeSub}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
