import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Clock, MapPin } from 'lucide-react';
import { Language } from '../types';
import { HERO_SHOWCASE } from '../data/atelierData';
import { translations } from '../data/i18n';
import './Hero.css';

interface HeroProps {
  lang: Language;
  apiConnected: boolean;
  onSelectService: (id: number) => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, apiConnected, onSelectService }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const copy = translations[lang].hero;
  const activeLook = HERO_SHOWCASE[activeIdx];

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SHOWCASE.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const onMove = (e: PointerEvent) => {
      if (window.innerWidth < 1024) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setParallax({ x: nx, y: ny });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const handleBookLook = () => {
    onSelectService(activeLook.serviceId);
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="hero-editorial"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Subtle Oversized Editorial Background Watermark */}
      <div
        className="hero-watermark"
        aria-hidden="true"
        style={{ transform: `translate3d(${parallax.x * -12}px, 0, 0)` }}
      >
        AP
      </div>

      <div className="container hero-editorial__shell">
        <div className="hero-left animate-fade-up">
          <div className="hero-editorial__eyebrow">
            <span className="hero-eyebrow-line" />
            <span>{copy.eyebrow}</span>
          </div>

          <div className="hero-editorial__kicker">{copy.kicker}</div>

          <h1 className="hero-editorial__title">
            <span className="hero-title-line">PODLENSKIH</span>
          </h1>

          <p className="hero-editorial__script">{copy.script}</p>

          <p className="hero-editorial__lead">{copy.tagline}</p>

          <div className="hero-editorial__actions">
            <a href="#booking" className="btn-primary">
              <span>{copy.bookBtn}</span>
              <ArrowRight size={15} strokeWidth={1.6} />
            </a>

            <a href="#gallery" className="btn-outline">
              <span>{copy.galleryBtn}</span>
            </a>
          </div>

          <div className="hero-meta">
            <span className="hero-meta__item">
              <Clock size={13} strokeWidth={1.6} />
              <span>{copy.hoursLabel}</span>
            </span>
            <span className="hero-meta__sep" aria-hidden="true" />
            <span className="hero-meta__item">{copy.durationLabel}</span>
            <span className="hero-meta__sep" aria-hidden="true" />
            <span className="hero-meta__item">
              <MapPin size={13} strokeWidth={1.6} />
              <span>{apiConnected ? copy.statusOnline : copy.statusLocal}</span>
            </span>
          </div>
        </div>

        {/* Right: Interactive Magazine Cover Stage */}
        <div className="hero-right animate-fade-up">
          <span className="hero-vertical-note" aria-hidden="true">
            {copy.floatingLabel}
          </span>

          <div
            className="hero-frame-backdrop"
            style={{
              transform: `translate3d(${parallax.x * 8}px, ${parallax.y * 6}px, 0)`,
            }}
            aria-hidden="true"
          />

          <div
            className="hero-stage"
            style={{
              transform: `translate3d(${parallax.x * -6}px, ${parallax.y * -4}px, 0)`,
            }}
          >
            <div className="hero-photo-frame">
              {HERO_SHOWCASE.map((item, idx) => (
                <img
                  key={item.id}
                  src={item.image}
                  alt={item.label[lang]}
                  decoding="async"
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  className={`hero-photo-slide ${idx === activeIdx ? 'is-active' : ''}`}
                />
              ))}
              <div className="hero-photo-index" aria-hidden="true">
                <span>{activeLook.num}</span>
                <span className="hero-photo-index__sep" />
                <span>0{HERO_SHOWCASE.length}</span>
              </div>
              <button
                type="button"
                className="hero-photo-book"
                onClick={handleBookLook}
              >
                <span>{copy.pickLookCta}</span>
                <ArrowUpRight size={13} strokeWidth={1.6} />
              </button>
            </div>

            {/* Crisp Editorial Look Switcher Bar */}
            <div className="hero-switcher" role="tablist" aria-label={copy.cardKicker}>
              {HERO_SHOWCASE.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`hero-switcher__btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveIdx(idx)}
                  >
                    <span className="hero-switcher__num">{item.num}</span>
                    <span className="hero-switcher__text">
                      <strong>{item.label[lang]}</strong>
                      <small>{item.meta[lang]}</small>
                    </span>
                    <span className={`hero-switcher__bar ${isActive && !paused ? 'is-running' : ''}`} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="hero-editorial__strip">
        <div className="container hero-strip__inner">
          {copy.tags.map((tag, idx) => (
            <span key={tag} className="hero-strip__item">
              <span className="hero-strip__num">0{idx + 1}</span>
              <span>{tag}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
