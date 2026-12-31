import React from 'react';
import { Language } from '../types';
import { translations } from '../data/i18n';
import './LuxuryMarquee.css';

interface LuxuryMarqueeProps {
  lang: Language;
}

export const LuxuryMarquee: React.FC<LuxuryMarqueeProps> = ({ lang }) => {
  const items = translations[lang].marquee;
  const repeated = [...items, ...items];

  return (
    <div className="editorial-marquee" aria-hidden="true">
      <div className="editorial-marquee__track">
        {repeated.map((label, idx) => (
          <span key={`${label}-${idx}`} className="editorial-marquee__item">
            <span className="editorial-marquee__dash" />
            <span>{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
};
