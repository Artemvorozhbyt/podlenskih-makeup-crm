import { BookingRecord, Language, ServiceItem } from '../types';

export const INSTAGRAM_HANDLE = 'a.podlenskih.mua';
export const INSTAGRAM_DM_URL = `https://ig.me/m/${INSTAGRAM_HANDLE}`;
export const WHATSAPP_PHONE = '48795869071';
export const TELEGRAM_HANDLE = 'AnnaPodlenskih';

export function buildInquiryMessage(lang: Language, service?: ServiceItem | null): string {
  if (service) {
    const title = service.title[lang];
    const price = service.pricePln;
    if (lang === 'pl') {
      return `Cześć Anno! Chciałabym umówić się na „${title}” (${price} zł) w STUDIO048, Mikołowska 9. Proszę o informację o wolnych terminach.`;
    }
    if (lang === 'en') {
      return `Hello Anna! I would like to book “${title}” (${price} zł) at STUDIO048, Mikołowska 9. Could you let me know your available times?`;
    }
    return `Вітаю, Анно! Хочу записатися на «${title}» (${price} zł) у STUDIO048, Mikołowska 9. Підкажіть, будь ласка, вільний час.`;
  }

  if (lang === 'pl') {
    return 'Cześć Anno! Chciałabym umówić się na makijaż w STUDIO048, Mikołowska 9. Proszę o wolne terminy.';
  }
  if (lang === 'en') {
    return 'Hello Anna! I would like to book a makeup appointment at STUDIO048, Mikołowska 9. Could you share available times?';
  }
  return 'Вітаю, Анно! Хочу записатися на макіяж у STUDIO048, Mikołowska 9. Підкажіть, будь ласка, вільний час.';
}

export function buildBookingMessage(
  lang: Language,
  booking: BookingRecord,
  serviceTitle: string
): string {
  const price = booking.totalPricePln;
  const code = booking.code;
  const when = `${booking.date}, ${booking.time}–${booking.endTime}`;
  if (lang === 'pl') {
    return `Cześć Anno! Zrobiłam rezerwację na stronie:\n• Kod: ${code}\n• Usługa: ${serviceTitle} (${price} zł)\n• Termin: ${when}\n• Imię: ${booking.name}\nDo zobaczenia w STUDIO048, Mikołowska 9!`;
  }
  if (lang === 'en') {
    return `Hello Anna! I just booked online:\n• Code: ${code}\n• Service: ${serviceTitle} (${price} zł)\n• Date & time: ${when}\n• Name: ${booking.name}\nSee you at STUDIO048, Mikołowska 9!`;
  }
  return `Вітаю, Анно! Щойно записалася через сайт:\n• Код: ${code}\n• Послуга: ${serviceTitle} (${price} zł)\n• Дата та час: ${when}\n• Ім'я: ${booking.name}\nДо зустрічі у STUDIO048, Mikołowska 9!`;
}

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export function getTelegramUrl(message: string): string {
  return `https://t.me/${TELEGRAM_HANDLE}?text=${encodeURIComponent(message)}`;
}

export async function copyToClipboardSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to execCommand below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
