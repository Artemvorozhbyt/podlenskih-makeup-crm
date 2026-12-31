import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Copy, Layers, X } from 'lucide-react';
import { Language, LookCategory, LookItem } from '../types';
import { LOOKBOOK } from '../data/atelierData';
import { translations } from '../data/i18n';
import './Lookbook.css';

interface LookbookProps {
  lang: Language;
  onBookLook: (serviceId: number) => void;
  onShowToast: (msg: string, type?: 'success' | 'error') => void;
}

export const Lookbook: React.FC<LookbookProps> = ({ lang, onBookLook, onShowToast }) => {
  const [filter, setFilter] = useState<LookCategory>('all');
  const [activeSeries, setActiveSeries] = useState<LookItem | null>(null);
  const [frameIndex, setFrameIndex] = useState(0);
  const t = translations[lang].gallery;

  const filteredLooks = useMemo(() => {
    if (filter === 'all') return LOOKBOOK;
    return LOOKBOOK.filter((item) => item.category === filter);
  }, [filter]);

  useEffect(() => {
    if (!activeSeries) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveSeries(null);
      if (e.key === 'ArrowRight') {
        setFrameIndex((prev) => (prev + 1) % activeSeries.frames.length);
      }
      if (e.key === 'ArrowLeft') {
        setFrameIndex((prev) => (prev - 1 + activeSeries.frames.length) % activeSeries.frames.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeSeries]);

  const filterKeys: LookCategory[] = ['all', 'classic', 'evening', 'editorial', 'day'];

  const handleOpenSeries = (look: LookItem) => {
    setActiveSeries(look);
    setFrameIndex(0);
  };

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      onShowToast(`${t.copiedToast} ${hex}`, 'success');
    } catch {
      onShowToast(`${t.copiedToast} ${hex}`, 'success');
    }
  };

  return (
    <section id="gallery" className="section-pad lookbook-section">
      <div className="container">
        <div className="lookbook-head reveal">
          <div>
            <div className="section-eyebrow">{t.sectionLabel}</div>
            <h2 className="section-title">{t.title}</h2>
            <p className="section-subtitle">{t.subtitle}</p>
          </div>

          <div className="lookbook-filters" role="tablist" aria-label={t.filtersAria}>
            {filterKeys.map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={filter === key}
                className={`lookbook-filter-btn ${filter === key ? 'is-active' : ''}`}
                onClick={() => setFilter(key)}
              >
                {t.filters[key]}
              </button>
            ))}
          </div>
        </div>

        <div className="lookbook-grid">
          {filteredLooks.map((look, idx) => {
            const altFrame = look.frames[1] ?? look.image;
            return (
              <article
                key={`${filter}-${look.id}`}
                className="look-card animate-fade-up"
                style={{ animationDelay: `${(idx % 3) * 0.07}s` }}
                onClick={() => handleOpenSeries(look)}
              >
                <div className="look-card__media">
                  <img
                    src={look.image}
                    alt={look.title[lang]}
                    loading="lazy"
                    decoding="async"
                    className="look-card__img look-card__img--primary"
                  />
                  <img
                    src={altFrame}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="look-card__img look-card__img--hover"
                  />

                  <div className="look-card__corner-top">
                    <span className="look-card__frames-badge">
                      <Layers size={11} strokeWidth={1.6} />
                      <span>
                        {look.frames.length} {t.framesWord}
                      </span>
                    </span>
                    <span className="look-card__open" aria-hidden="true">
                      <ArrowUpRight size={15} strokeWidth={1.6} />
                    </span>
                  </div>

                  <div className="look-card__hover-bar">
                    <span>
                      {t.hoverHint} · {look.code}
                    </span>
                    <ArrowUpRight size={14} strokeWidth={1.6} />
                  </div>
                </div>

                <div className="look-card__caption">
                  <div className="look-card__meta">
                    <span className="look-card__cat">
                      <em>{look.code}</em> · {look.mood[lang]}
                    </span>
                    <div className="look-card__swatches">
                      {look.palette.map((hex) => (
                        <span
                          key={hex}
                          className="look-swatch"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </div>
                  </div>
                  <h3 className="look-card__title">{look.title[lang]}</h3>
                  <p className="look-card__desc">{look.details[lang]}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeSeries && (
        <div
          className="look-lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveSeries(null)}
        >
          <div className="look-lightbox__panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="look-lightbox__close"
              onClick={() => setActiveSeries(null)}
              aria-label={t.close}
            >
              <X size={18} strokeWidth={1.6} />
            </button>

            <div className="look-lightbox__media">
              <img
                src={activeSeries.frames[frameIndex]}
                alt={`${activeSeries.title[lang]} — ${frameIndex + 1}`}
              />
              <span className="look-lightbox__counter">
                {t.seriesLabel} {activeSeries.code} · {frameIndex + 1} / {activeSeries.frames.length}
              </span>
              {activeSeries.frames.length > 1 && (
                <>
                  <button
                    type="button"
                    className="look-lightbox__nav prev"
                    onClick={() =>
                      setFrameIndex(
                        (frameIndex - 1 + activeSeries.frames.length) % activeSeries.frames.length
                      )
                    }
                    aria-label={t.prevLook}
                  >
                    <ChevronLeft size={19} strokeWidth={1.6} />
                  </button>
                  <button
                    type="button"
                    className="look-lightbox__nav next"
                    onClick={() =>
                      setFrameIndex((frameIndex + 1) % activeSeries.frames.length)
                    }
                    aria-label={t.nextLook}
                  >
                    <ChevronRight size={19} strokeWidth={1.6} />
                  </button>
                </>
              )}
            </div>

            <div className="look-lightbox__info">
              <span className="section-eyebrow">{activeSeries.mood[lang]}</span>
              <h3 className="look-lightbox__title">{activeSeries.title[lang]}</h3>
              <p className="look-lightbox__desc">{activeSeries.details[lang]}</p>

              {/* Clickable 3-frame studio filmstrip */}
              <div className="look-lightbox__strip">
                {activeSeries.frames.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    className={`look-lightbox__thumb ${i === frameIndex ? 'is-active' : ''}`}
                    onClick={() => setFrameIndex(i)}
                    aria-label={`${i + 1}`}
                  >
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>

              <div className="look-lightbox__palette">
                <span className="look-lightbox__palette-label">{t.paletteLabel}</span>
                <div className="look-lightbox__swatches">
                  {activeSeries.palette.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      className="look-swatch-item"
                      onClick={() => handleCopyHex(hex)}
                    >
                      <span className="look-swatch" style={{ backgroundColor: hex }} />
                      <span>{hex}</span>
                      <Copy size={10} strokeWidth={1.6} />
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="btn-primary look-lightbox__cta"
                onClick={() => {
                  onBookLook(activeSeries.serviceId);
                  setActiveSeries(null);
                  document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>{t.bookLook}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
