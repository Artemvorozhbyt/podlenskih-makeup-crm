import React, { useMemo, useState } from 'react';
import { Star } from 'lucide-react';
import { Language, ReviewItem } from '../types';
import { translations } from '../data/i18n';
import './ReviewsSection.css';

interface ReviewsSectionProps {
  lang: Language;
  reviews: ReviewItem[];
  onAddReview: (name: string, text: string, rating: number) => void;
  onShowToast: (msg: string, type?: 'success' | 'error') => void;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  lang,
  reviews,
  onAddReview,
  onShowToast,
}) => {
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  const t = translations[lang].reviews;

  const avgRating = useMemo(() => {
    if (!reviews.length) return 5.0;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return sum / reviews.length;
  }, [reviews]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) {
      onShowToast(t.validationError, 'error');
      return;
    }
    onAddReview(name.trim(), text.trim(), rating);
    setName('');
    setText('');
    setRating(5);
    onShowToast(t.addedToast, 'success');
  };

  const activeStars = hoverRating ?? rating;

  return (
    <section id="reviews" className="section-pad reviews-section">
      <div className="container">
        <div className="reviews-top">
          <div>
            <div className="section-eyebrow">{t.sectionLabel}</div>
            <h2 className="section-title">{t.title}</h2>
          </div>

          <div className="reviews-score-card">
            <span className="reviews-score-card__num">{avgRating.toFixed(1)}</span>
            <div>
              <div className="reviews-score-card__stars">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    size={15}
                    strokeWidth={1.6}
                    fill={n <= Math.round(avgRating) ? 'currentColor' : 'none'}
                  />
                ))}
              </div>
              <div className="reviews-score-card__meta">
                {t.basedOn} {reviews.length} {t.reviewsWord}
              </div>
            </div>
          </div>
        </div>

        <div className="reviews-grid">
          {reviews.map((rev) => (
            <article key={rev.id} className="review-card">
              <div className="review-card__top">
                <div className="review-card__stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      size={13}
                      strokeWidth={1.6}
                      fill={n <= rev.rating ? 'currentColor' : 'none'}
                    />
                  ))}
                </div>
                <span className="review-card__tag">{rev.serviceTag[lang]}</span>
              </div>

              <p className="review-card__text">“{rev.text}”</p>

              <div className="review-card__author">
                <strong>{rev.name}</strong>
                <span>{rev.date}</span>
              </div>
            </article>
          ))}
        </div>

        <form className="review-form-card" onSubmit={handleSubmit} noValidate>
          <div className="review-form-card__head">
            <h3>{t.formTitle}</h3>
            <div className="star-picker" role="radiogroup" aria-label={t.ratingAria}>
              {[1, 2, 3, 4, 5].map((val) => (
                <button
                  key={val}
                  type="button"
                  className={`star-picker__btn ${val <= activeStars ? 'is-active' : ''}`}
                  onMouseEnter={() => setHoverRating(val)}
                  onMouseLeave={() => setHoverRating(null)}
                  onClick={() => setRating(val)}
                  aria-label={`${val} ${t.starWord}`}
                >
                  <Star size={20} strokeWidth={1.6} fill={val <= activeStars ? 'currentColor' : 'none'} />
                </button>
              ))}
            </div>
          </div>

          <div className="review-form-card__fields">
            <input
              type="text"
              placeholder={t.namePlaceholder}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <textarea
              placeholder={t.textPlaceholder}
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={3}
              required
            />
            <button type="submit" className="btn-primary">
              {t.submitBtn}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
