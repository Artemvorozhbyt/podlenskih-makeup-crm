import React from 'react';
import {
  Clock,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { Language, ServiceItem } from '../types';
import { translations } from '../data/i18n';
import {
  buildInquiryMessage,
  copyToClipboardSafe,
  getTelegramUrl,
  getWhatsAppUrl,
  INSTAGRAM_DM_URL,
} from '../utils/messengerLinks';
import './ContactSection.css';

interface ContactSectionProps {
  lang: Language;
  selectedService?: ServiceItem | null;
  onShowToast: (message: string, type?: 'success' | 'error') => void;
  onOpenPrivacy: () => void;
}

const MAPS_URL = 'https://maps.google.com/?q=STUDIO048+Miko%C5%82owska+9+Katowice';
const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=STUDIO048%20Miko%C5%82owska%209%20Katowice&t=&z=16&ie=UTF8&iwloc=&output=embed';

export const ContactSection: React.FC<ContactSectionProps> = ({
  lang,
  selectedService,
  onShowToast,
  onOpenPrivacy,
}) => {
  const t = translations[lang].contact;
  const inquiryMessage = buildInquiryMessage(lang, selectedService);
  const waHref = getWhatsAppUrl(inquiryMessage);
  const tgHref = getTelegramUrl(inquiryMessage);

  const handleInstagramClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const copied = await copyToClipboardSafe(inquiryMessage);
    onShowToast(copied ? t.instagramCopiedToast : t.instagramCopyFallbackToast, 'success');
    window.open(INSTAGRAM_DM_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="section-pad contact-section">
      <div className="container">
        <div className="contact-shell">
          <div className="contact-left">
            <div className="contact-monogram">AP</div>

            <div className="micro-title">{t.eyebrow}</div>
            <h2 className="contact-title">{t.title}</h2>
            <p className="contact-sub">{t.subtitle}</p>

            <div className="contact-divider" />

            <div className="contact-items">
              <a href="tel:+48795869071" className="contact-item">
                <span className="contact-icon">
                  <Phone size={14} strokeWidth={1.6} />
                </span>
                <span>+48 795 869 071</span>
              </a>

              <a href="mailto:podlenskih440@gmail.com" className="contact-item">
                <span className="contact-icon">
                  <Mail size={14} strokeWidth={1.6} />
                </span>
                <span>podlenskih440@gmail.com</span>
              </a>

              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item contact-item--address"
              >
                <span className="contact-icon">
                  <MapPin size={14} strokeWidth={1.6} />
                </span>
                <span>
                  <strong>{t.salonTitle}</strong>
                  <small>{t.salonAddressLine1}</small>
                  <small>{t.salonAddressLine2}</small>
                  <em className="contact-salon-note">{t.salonNote}</em>
                </span>
              </a>
            </div>

            <div className="contact-divider" />

            <div className="social-row">
              <a
                href={INSTAGRAM_DM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Direct"
                title={t.sendToInstagram}
                onClick={handleInstagramClick}
              >
                <Instagram size={17} strokeWidth={1.6} />
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title={t.sendToWhatsapp}
              >
                <MessageCircle size={17} strokeWidth={1.6} />
              </a>
              <a
                href={tgHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                title={t.sendToTelegram}
              >
                <Send size={17} strokeWidth={1.6} />
              </a>
            </div>
            <p className="social-autofill-hint">{t.messengerHint}</p>

            <div className="contact-hours">
              <Clock size={14} strokeWidth={1.6} />
              <span>{t.hours}</span>
            </div>

            <div className="contact-script-note">{t.scriptNote}</div>
            <p className="contact-small-note">
              {t.smallNote1}
              <br />
              {t.smallNote2}
            </p>
          </div>

          <div className="contact-map">
            <div className="map-badge">
              <span>{t.mapBadgeTitle}</span>
              <em>{t.mapBadgeSub}</em>
            </div>

            <div className="map-controls">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="map-ext-btn"
              >
                <span>{t.openMaps}</span>
                <ExternalLink size={13} strokeWidth={1.6} />
              </a>
            </div>

            <iframe
              title={t.iframeTitle}
              src={MAPS_EMBED_URL}
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>

        <footer className="site-footer">
          <span>{t.footerLine}</span>
          <button type="button" className="site-footer__rodo" onClick={onOpenPrivacy}>
            {lang === 'pl'
              ? 'Polityka prywatności (RODO)'
              : lang === 'en'
                ? 'Privacy Policy (GDPR / RODO)'
                : 'Політика конфіденційності (RODO)'}
          </button>
          <span className="site-footer__copy">
            © {new Date().getFullYear()} PODLENSKIH · ANNA PODLENSKIH · STUDIO048
          </span>
        </footer>
      </div>
    </section>
  );
};
