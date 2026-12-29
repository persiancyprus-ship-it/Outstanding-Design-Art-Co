import { buildWhatsAppUrl } from "../config";
import { useI18n } from "../lib/i18n";
import { InstagramAppBadge, WhatsAppAppBadge } from "./BrandIcons";

export function FloatingActions() {
  const { lang, isRTL } = useI18n();
  const waHref = buildWhatsAppUrl(
    lang === "ar"
      ? "مرحباً فن التصميم المتميّز، أود الاستفسار عن خدمات التصميم الداخلي."
      : lang === "fa"
        ? "سلام هنر طراحی متمایز، مایل به دریافت اطلاعات درباره خدمات طراحی داخلی هستم."
        : "Hello Outstanding Design Art, I would like to inquire about your interior design services."
  );

  return (
    <div
      className={`fixed bottom-4 z-30 flex items-center gap-1 rounded-full border border-white/15 bg-[#090A0D]/85 p-1 shadow-[0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:bottom-5 sm:gap-1.5 sm:p-1.5 ${
        isRTL ? "left-3 sm:left-6" : "right-3 sm:right-6"
      }`}
    >
      <a
        href="https://www.instagram.com/Artdesigner_Oman/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === "ar" ? "إنستغرام" : lang === "fa" ? "اینستاگرام" : "Instagram"}
        className="lux-fab block h-8 w-8 overflow-hidden rounded-full transition-transform hover:scale-105 sm:h-9 sm:w-9"
      >
        <InstagramAppBadge className="h-full w-full" />
      </a>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === "ar" ? "واتساب" : lang === "fa" ? "واتساپ" : "WhatsApp"}
        className="lux-fab block h-8 w-8 overflow-hidden rounded-full transition-transform hover:scale-105 sm:h-9 sm:w-9"
      >
        <WhatsAppAppBadge className="h-full w-full" />
      </a>
    </div>
  );
}
