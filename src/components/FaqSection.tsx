import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/i18n';
import './FaqSection.css';

interface FaqSectionProps {
  lang: Language;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ lang }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const t = translations[lang].faq;

  return (
    <section id="faq" className="section-pad faq-section">
      <div className="container faq-layout">
        <div className="faq-intro reveal">
          <div className="section-eyebrow">{t.sectionLabel}</div>
          <h2 className="section-title">{t.title}</h2>
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        <div className="faq-list reveal reveal-delay-1">
          {t.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            const num = String(idx + 1).padStart(2, '0');
            return (
              <div key={item.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  <span className="faq-num">{num}</span>
                  <span className="faq-question">{item.q}</span>
                  <span className="faq-icon" aria-hidden="true">
                    {isOpen ? (
                      <Minus size={16} strokeWidth={1.5} />
                    ) : (
                      <Plus size={16} strokeWidth={1.5} />
                    )}
                  </span>
                </button>
                <div className="faq-panel">
                  <div className="faq-panel__inner">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
