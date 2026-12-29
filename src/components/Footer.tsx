import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { STUDIO_MEDIA } from "../assets";
import { BRAND } from "../config";
import { CATEGORY_LIST } from "../data/translations";
import { useCms } from "../lib/cms";
import { useI18n } from "../lib/i18n";
import { Link } from "../lib/router";
import { InstagramLogo, IranFlag, WhatsAppLogo } from "./BrandIcons";

export function Footer() {
  const { t, lang, setLanguage } = useI18n();
  const { data: cmsData, adminMode, setDashboardOpen } = useCms();
  const year = new Date().getFullYear();

  const phoneDisplay = cmsData.contact.phoneDisplay?.trim() || BRAND.phoneDisplay;
  const emailDisplay = cmsData.contact.email?.trim() || BRAND.email;
  const igDisplay = cmsData.contact.instagramHandle?.trim() || BRAND.instagramHandle;
  const phoneDigits = phoneDisplay.replace(/[^\d]/g, "") || BRAND.phoneRaw;
  const phoneHref = `tel:+${phoneDigits}`;
  const whatsappHref = `https://wa.me/${phoneDigits}`;
  const emailHref = `mailto:${emailDisplay}`;
  const cleanHandle = igDisplay.replace(/^@/, "");
  const instagramHref = cleanHandle
    ? `https://www.instagram.com/${cleanHandle}/`
    : BRAND.instagramUrl;

  const catLabel = (cat: (typeof CATEGORY_LIST)[number]) =>
    lang === "ar" ? cat.ar : lang === "fa" ? cat.fa : cat.en;

  return (
    <footer className="relative border-t border-white/10 bg-[#0B0D10] text-[#F8F6F2]">
      <div className="pointer-events-none absolute inset-0 bg-dot-grid-subtle opacity-40" />
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-5 lg:col-span-4">
            <Link
              to="/"
              className="group inline-flex flex-col items-start gap-3 transition-opacity duration-300 hover:opacity-95"
              aria-label={t.brand}
            >
              <span className="block w-52 overflow-hidden border border-[#C8A24A]/35 bg-[#132346] shadow-[0_8px_28px_rgba(0,0,0,0.45)] transition-colors duration-300 group-hover:border-[#E4C77C]/70 sm:w-56">
                <img
                  src={STUDIO_MEDIA.brandLogo}
                  alt={t.brand}
                  className="aspect-video w-full object-cover"
                />
              </span>
              {lang !== "en" && (
                <span className="font-editorial text-lg font-semibold tracking-tight text-[#F8F6F2] transition-colors duration-300 group-hover:text-[#E4C77C]">
                  {t.brand}
                </span>
              )}
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#F8F6F2]/70">
              {t.footer.description}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="space-y-4 lg:col-span-2">
            <h3 className="text-sm font-semibold text-[#F8F6F2]">{t.footer.quickLinksHeading}</h3>
            <ul className="space-y-2.5 text-sm text-[#F8F6F2]/70">
              <li>
                <Link to="/" className="transition-colors duration-300 hover:text-[#E4C77C]">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="transition-colors duration-300 hover:text-[#E4C77C]"
                >
                  {t.nav.projects}
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="transition-colors duration-300 hover:text-[#E4C77C]"
                >
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link
                  to="/studio"
                  className="transition-colors duration-300 hover:text-[#E4C77C]"
                >
                  {t.nav.studio}
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors duration-300 hover:text-[#E4C77C]">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="transition-colors duration-300 hover:text-[#E4C77C]"
                >
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="transition-colors duration-300 hover:text-[#E4C77C]"
                >
                  {t.nav.blog}
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Categories Column */}
          <div className="space-y-4 lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#F8F6F2]">{t.footer.servicesHeading}</h3>
            <ul className="space-y-2.5 text-sm text-[#F8F6F2]/70">
              {CATEGORY_LIST.slice(0, 6).map((cat) => (
                <li key={cat.key}>
                  <Link
                    to={`/projects?category=${cat.key}`}
                    className="transition-colors duration-300 hover:text-[#E4C77C]"
                  >
                    {catLabel(cat)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-4 lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#F8F6F2]">{t.footer.contactHeading}</h3>
            <ul className="space-y-3 text-sm text-[#F8F6F2]/75">
              <li>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <a
                    href={phoneHref}
                    className="group inline-flex items-center gap-2.5 transition-colors duration-300 hover:text-[#E4C77C]"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-[#C8A24A] transition-transform duration-300 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span dir="ltr" className="tabular-nums">
                      {phoneDisplay}
                    </span>
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#25D366] transition-opacity duration-300 hover:opacity-80"
                  >
                    <WhatsAppLogo className="h-3.5 w-3.5 shrink-0" />
                    <span>{lang === "ar" ? "واتساب" : lang === "fa" ? "واتساپ" : "WhatsApp"}</span>
                  </a>
                </div>
              </li>
              <li>
                <a
                  href={emailHref}
                  className="flex items-center gap-2.5 transition-colors duration-300 hover:text-[#E4C77C]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#C8A24A]" aria-hidden="true" />
                  <span className="truncate">{emailDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 transition-colors duration-300 hover:text-[#E4C77C]"
                >
                  <InstagramLogo className="h-4 w-4 shrink-0 text-[#E4405F] transition-transform duration-300 group-hover:scale-110" />
                  <span dir="ltr">{igDisplay}</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-[#F8F6F2]/65">
                <MapPin className="h-4 w-4 shrink-0 text-[#C8A24A]" aria-hidden="true" />
                <span>{t.locationLabel}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#F8F6F2]/55 sm:flex-row sm:items-center">
          <p>
            © {year} {t.brand}. {t.footer.copyright}
          </p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <Link
              to="/privacy-policy"
              className="transition-colors duration-300 hover:text-[#E4C77C]"
            >
              {t.footer.privacyLink}
            </Link>
            <Link
              to="/refund-and-returns-policy"
              className="transition-colors duration-300 hover:text-[#E4C77C]"
            >
              {lang === "ar"
                ? "سياسة الاسترداد"
                : lang === "fa"
                  ? "سیاست بازگشت وجه"
                  : "Refund Policy"}
            </Link>

            <span aria-hidden="true" className="text-white/20">
              |
            </span>

            {/* Iran flag + "pers" button to switch entire website to Persian */}
            <button
              type="button"
              dir="ltr"
              onClick={() => setLanguage("fa")}
              aria-label="Switch website language to Persian"
              aria-pressed={lang === "fa"}
              className={`lux-btn-outline inline-flex items-center gap-2 border px-2.5 py-1 text-xs font-medium tracking-wide ${
                lang === "fa"
                  ? "border-[#E4C77C] bg-[#C8A24A]/15 text-[#E4C77C]"
                  : "border-white/15 bg-[#14171D] text-[#F8F6F2]/80 hover:border-[#E4C77C] hover:text-[#E4C77C]"
              }`}
            >
              <IranFlag className="h-3.5 w-[21px] shrink-0" />
              <span>pers</span>
            </button>

            {/* Admin Visual CMS Mode button (shown only when admin mode is active via /admin) */}
            {adminMode && (
              <button
                type="button"
                onClick={() => setDashboardOpen(true)}
                aria-label="Open Admin Mode"
                className="lux-btn-outline inline-flex items-center gap-1.5 border border-[#E8CC7D] bg-[#D4AF37]/20 px-2.5 py-1 text-xs font-medium text-[#E8CC7D]"
              >
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {lang === "fa" ? "ادمین" : lang === "ar" ? "الإدارة" : "Admin"}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
