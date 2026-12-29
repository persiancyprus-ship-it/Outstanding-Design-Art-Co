import {
  Calendar,
  CalendarPlus,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Ruler,
  Sun,
  Sunset,
} from "lucide-react";
import React, { useMemo, useState } from "react";
import { InstagramLogo, WhatsAppLogo } from "../components/BrandIcons";
import { EditableText } from "../components/EditableText";
import { BRAND, buildWhatsAppUrl } from "../config";
import { SERVICE_OFFERINGS } from "../data/pages";
import { getNeighborhoods } from "../data/projects";
import { useCms } from "../lib/cms";
import { useI18n } from "../lib/i18n";
import type { Language } from "../types";

type TimeSlot = "morning" | "afternoon";

const BOOKING_COPY: Record<
  Language,
  {
    badge: string;
    heading: string;
    subheading: string;
    areaLabel: string;
    otherAreaOption: string;
    otherAreaPlaceholder: string;
    dateLabel: string;
    slotLabel: string;
    morningTitle: string;
    morningHours: string;
    afternoonTitle: string;
    afternoonHours: string;
    workTypeLabel: string;
    fullRenovationOption: string;
    nameLabel: string;
    namePlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    perk1: string;
    perk2: string;
    perk3: string;
    submitBtn: string;
    calendarBtn: string;
    readyTitle: string;
    readyDesc: string;
    openWhatsAppBtn: string;
    editBtn: string;
    validationError: string;
    icsTitlePrefix: string;
    icsDescriptionPrefix: string;
    icsDownloadedNotice: string;
  }
> = {
  en: {
    badge: "Complimentary Site Visit · Muscat",
    heading: "Book a Free On-Site Measurement",
    subheading:
      "Select your Muscat neighborhood, preferred day, and time slot. Our specialist arrives with finish samples and laser measurement tools — completely free with no obligation.",
    areaLabel: "Neighborhood in Muscat",
    otherAreaOption: "Other area in Muscat",
    otherAreaPlaceholder: "Enter your area or compound",
    dateLabel: "Preferred Date",
    slotLabel: "Preferred Time Window",
    morningTitle: "Morning",
    morningHours: "09:00 AM – 01:00 PM",
    afternoonTitle: "Afternoon",
    afternoonHours: "02:00 PM – 08:00 PM",
    workTypeLabel: "Project / Work Type",
    fullRenovationOption: "Full Villa / Apartment Renovation",
    nameLabel: "Full Name",
    namePlaceholder: "Your name",
    notesLabel: "Project Notes (optional)",
    notesPlaceholder: "Approximate room count, preferred style, or villa access notes...",
    perk1: "Laser measurement & layout review",
    perk2: "Physical MDF, veneer & hardware samples",
    perk3: "Clear itemized quote after visit",
    submitBtn: "Book & Send to WhatsApp",
    calendarBtn: "Save to Calendar (.ics)",
    readyTitle: "Your Site Visit Request Is Ready",
    readyDesc:
      "Send the summary below directly to our WhatsApp desk to confirm your appointment, or save a calendar reminder.",
    openWhatsAppBtn: "Send via WhatsApp",
    editBtn: "Edit Booking",
    validationError: "Please enter your name, select a valid date, and specify your area.",
    icsTitlePrefix: "ODA Free Site Visit",
    icsDescriptionPrefix: "Complimentary interior design consultation and measurement with Outstanding Design Art (+968 7922 2470).",
    icsDownloadedNotice: "Calendar file downloaded.",
  },
  ar: {
    badge: "زيارة معاينة مجانية · مسقط",
    heading: "احجز موعد معاينة ورفع مقاسات مجاناً",
    subheading:
      "اختر منطقتك في مسقط واليوم والفترة المناسبة لك. يصل فريقنا مع عينات الخامات وأجهزة القياس بالليزر — مجاناً بالكامل ودون أي التزام.",
    areaLabel: "المنطقة في مسقط",
    otherAreaOption: "منطقة أخرى في مسقط",
    otherAreaPlaceholder: "اكتب اسم المنطقة أو المجمع",
    dateLabel: "اليوم المفضّل",
    slotLabel: "الفترة الزمنية المناسبة",
    morningTitle: "صباحاً",
    morningHours: "٠٩:٠٠ صباحاً – ٠١:٠٠ ظهراً",
    afternoonTitle: "مساءً",
    afternoonHours: "٠٢:٠٠ ظهراً – ٠٨:٠٠ مساءً",
    workTypeLabel: "نوع العمل المطلوب",
    fullRenovationOption: "تجديد كامل لفيلا أو شقة",
    nameLabel: "الاسم الكامل",
    namePlaceholder: "اكتب اسمك",
    notesLabel: "ملاحظات المشروع (اختياري)",
    notesPlaceholder: "عدد الغرف التقريبي، النمط المفضّل أو تفاصيل الموقع...",
    perk1: "رفع مقاسات دقيق بالليزر ومراجعة المخطط",
    perk2: "عرض عينات خامات MDF والقشرة والإكسسوارات",
    perk3: "عرض سعر شفاف ومفصّل بعد الزيارة",
    submitBtn: "تأكيد وإرسال إلى واتساب",
    calendarBtn: "إضافة إلى التقويم (.ics)",
    readyTitle: "طلب حجز الزيارة جاهز للإرسال",
    readyDesc:
      "أرسل تفاصيل الموعد عبر واتساب لتأكيده فوراً مع فريقنا، أو احفظ التذكير في تقويم جهازك.",
    openWhatsAppBtn: "إرسال عبر واتساب",
    editBtn: "تعديل الموعد",
    validationError: "يرجى إدخال الاسم واختيار تاريخ صحيح وتحديد المنطقة.",
    icsTitlePrefix: "زيارة معاينة مجانية - ODA",
    icsDescriptionPrefix: "استشارة تصميم داخلي ورفع مقاسات مجاني مع فن التصميم المتميّز (+968 7922 2470).",
    icsDownloadedNotice: "تم تنزيل ملف التقويم بنجاح.",
  },
  fa: {
    badge: "بازدید و اندازه‌گیری رایگان · مسقط",
    heading: "رزرو آنلاین بازدید کارشناس و اندازه‌گیری",
    subheading:
      "منطقه خود در مسقط، روز و بازه زمانی دلخواه را انتخاب کنید. کارشناس ما همراه با سمپل متریال و متر لیزری در محل حاضر می‌شود — کاملاً رایگان و بدون هیچ تعهدی.",
    areaLabel: "انتخاب منطقه در مسقط",
    otherAreaOption: "سایر مناطق مسقط",
    otherAreaPlaceholder: "نام محله یا شهرک را بنویسید",
    dateLabel: "انتخاب روز بازدید",
    slotLabel: "بازه زمانی دلخواه",
    morningTitle: "صبح",
    morningHours: "۰۹:۰۰ تا ۱۳:۰۰",
    afternoonTitle: "عصر",
    afternoonHours: "۱۴:۰۰ تا ۲۰:۰۰",
    workTypeLabel: "انتخاب نوع کار",
    fullRenovationOption: "بازسازی کامل ویلا یا آپارتمان",
    nameLabel: "نام و نام خانوادگی",
    namePlaceholder: "نام شما",
    notesLabel: "توضیحات تکمیلی (اختیاری)",
    notesPlaceholder: "متراژ تقریبی، سبک دلخواه یا شماره تماس هماهنگی...",
    perk1: "اندازه‌گیری دقیق لیزری و بررسی فضا",
    perk2: "همراه داشتن نمونه واقعی MDF، روکش و یراق‌آلات",
    perk3: "ارائه پیش‌فاکتور شفاف پس از بازدید",
    submitBtn: "ثبت و ارسال سریع به واتساپ",
    calendarBtn: "ذخیره در تقویم (.ics)",
    readyTitle: "درخواست بازدید شما آماده ارسال است",
    readyDesc:
      "خلاصه زیر را مستقیم به واتساپ ارسال کنید تا زمان بازدید نهایی شود، یا یادآور را در تقویم خود ذخیره نمایید.",
    openWhatsAppBtn: "ارسال به واتساپ",
    editBtn: "ویرایش اطلاعات",
    validationError: "لطفاً نام، تاریخ معتبر و منطقه در مسقط را تکمیل کنید.",
    icsTitlePrefix: "بازدید رایگان ODA",
    icsDescriptionPrefix: "مشاوره و اندازه‌گیری رایگان طراحی داخلی با استودیو هنر طراحی متمایز (+968 7922 2470).",
    icsDownloadedNotice: "فایل تقویم ذخیره شد.",
  },
};

const OTHER_AREA_VALUE = "__other__";
const FULL_RENOVATION_VALUE = "full-renovation";

function formatLocalDateInput(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getTodayStr(): string {
  return formatLocalDateInput(new Date());
}

function getTomorrowStr(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return formatLocalDateInput(d);
}

function formatReadableDate(dateStr: string, lang: Language): string {
  const parts = dateStr.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
  const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
  const locale = lang === "ar" ? "ar-OM" : lang === "fa" ? "fa-IR" : "en-GB";
  try {
    return new Intl.DateTimeFormat(locale, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(dateObj);
  } catch {
    return dateStr;
  }
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function toUtcIcsStamp(date: Date): string {
  const y = date.getUTCFullYear();
  const mo = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  const h = String(date.getUTCHours()).padStart(2, "0");
  const mi = String(date.getUTCMinutes()).padStart(2, "0");
  const s = String(date.getUTCSeconds()).padStart(2, "0");
  return `${y}${mo}${d}T${h}${mi}${s}Z`;
}

function downloadSiteVisitIcs(params: {
  dateStr: string;
  slot: TimeSlot;
  title: string;
  description: string;
  location: string;
}) {
  const [y, m, d] = params.dateStr.split("-").map(Number);
  // Muscat is UTC+04:00 year-round (no DST).
  // Morning window: 10:00-11:00 local => 06:00-07:00 UTC
  // Afternoon window: 16:00-17:00 local => 12:00-13:00 UTC
  const startHourUtc = params.slot === "morning" ? 6 : 12;
  const startUtc = new Date(Date.UTC(y, m - 1, d, startHourUtc, 0, 0));
  const endUtc = new Date(Date.UTC(y, m - 1, d, startHourUtc + 1, 0, 0));
  const uid = `oda-visit-${Date.now()}@outstandingdesignart.com`;

  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Outstanding Design Art//Site Visit Booking//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${toUtcIcsStamp(new Date())}`,
    `DTSTART:${toUtcIcsStamp(startUtc)}`,
    `DTEND:${toUtcIcsStamp(endUtc)}`,
    `SUMMARY:${escapeIcsText(params.title)}`,
    `DESCRIPTION:${escapeIcsText(params.description)}`,
    `LOCATION:${escapeIcsText(params.location)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const blob = new Blob([icsLines.join("\r\n")], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `ODA-Site-Visit-${params.dateStr}.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function ContactPage() {
  const { t, lang } = useI18n();
  const { data: cmsData } = useCms();
  const b = BOOKING_COPY[lang];

  const neighborhoods = useMemo(() => getNeighborhoods(lang), [lang]);
  const [selectedArea, setSelectedArea] = useState<string>(neighborhoods[0] ?? OTHER_AREA_VALUE);
  const [customArea, setCustomArea] = useState("");
  const [visitDate, setVisitDate] = useState<string>(getTomorrowStr());
  const [slot, setSlot] = useState<TimeSlot>("morning");
  const [workType, setWorkType] = useState<string>(SERVICE_OFFERINGS[0].id);
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [icsNotice, setIcsNotice] = useState(false);
  const [readyBooking, setReadyBooking] = useState<{
    message: string;
    dateStr: string;
    slot: TimeSlot;
    areaLabel: string;
    workLabel: string;
  } | null>(null);

  const effectiveArea =
    selectedArea === OTHER_AREA_VALUE
      ? customArea.trim()
      : neighborhoods.includes(selectedArea)
        ? selectedArea
        : neighborhoods[0] ?? customArea.trim();

  const getServiceLabel = (id: string): string => {
    if (id === FULL_RENOVATION_VALUE) return b.fullRenovationOption;
    const found = SERVICE_OFFERINGS.find((s) => s.id === id);
    if (!found) return b.fullRenovationOption;
    return lang === "ar" ? found.arTitle : lang === "fa" ? found.faTitle : found.enTitle;
  };

  const getSlotLabel = (s: TimeSlot): string =>
    s === "morning"
      ? `${b.morningTitle} (${b.morningHours})`
      : `${b.afternoonTitle} (${b.afternoonHours})`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !effectiveArea || !visitDate) {
      setError(b.validationError);
      return;
    }
    setError("");
    setIcsNotice(false);

    const workLabel = getServiceLabel(workType);
    const readableDate = formatReadableDate(visitDate, lang);
    const slotText = getSlotLabel(slot);

    const message =
      lang === "ar"
        ? `مرحباً فن التصميم المتميّز، أرغب في حجز زيارة معاينة ورفع مقاسات مجانية:\n\nالاسم: ${name.trim()}\nالمنطقة في مسقط: ${effectiveArea}\nاليوم المفضّل: ${readableDate}\nالفترة: ${slotText}\nنوع العمل: ${workLabel}${notes.trim() ? `\nملاحظات: ${notes.trim()}` : ""}`
        : lang === "fa"
          ? `سلام هنر طراحی متمایز، درخواست رزرو بازدید و اندازه‌گیری رایگان دارم:\n\nنام: ${name.trim()}\nمنطقه در مسقط: ${effectiveArea}\nتاریخ بازدید: ${readableDate}\nبازه زمانی: ${slotText}\nنوع کار: ${workLabel}${notes.trim() ? `\nتوضیحات: ${notes.trim()}` : ""}`
          : `Hello Outstanding Design Art, I would like to book a free site visit & laser measurement:\n\nName: ${name.trim()}\nArea in Muscat: ${effectiveArea}\nPreferred Date: ${readableDate}\nTime Window: ${slotText}\nWork Type: ${workLabel}${notes.trim() ? `\nNotes: ${notes.trim()}` : ""}`;

    setReadyBooking({
      message,
      dateStr: visitDate,
      slot,
      areaLabel: effectiveArea,
      workLabel,
    });
  };

  const handleDownloadCalendar = () => {
    if (!readyBooking) return;
    downloadSiteVisitIcs({
      dateStr: readyBooking.dateStr,
      slot: readyBooking.slot,
      title: `${b.icsTitlePrefix} — ${readyBooking.workLabel}`,
      description: `${b.icsDescriptionPrefix}\n${readyBooking.message}`,
      location: `${readyBooking.areaLabel}, Muscat, Oman`,
    });
    setIcsNotice(true);
  };

  const phoneDisplay = cmsData.contact.phoneDisplay?.trim() || BRAND.phoneDisplay;
  const emailDisplay = cmsData.contact.email?.trim() || BRAND.email;
  const instagramHandle = cmsData.contact.instagramHandle?.trim() || BRAND.instagramHandle;
  const phoneDigits = phoneDisplay.replace(/[^\d]/g, "");
  const whatsappHref = phoneDigits ? `https://wa.me/${phoneDigits}` : BRAND.whatsappBase;
  const cleanHandle = instagramHandle.replace(/^@/, "");
  const instagramHref = cleanHandle
    ? `https://www.instagram.com/${cleanHandle}/`
    : BRAND.instagramUrl;

  const contactCards = [
    {
      id: "whatsapp",
      icon: <WhatsAppLogo className="h-5 w-5 text-[#25D366]" />,
      title: t.contact.phoneTitle,
      value: phoneDisplay,
      href: whatsappHref,
      dir: "ltr" as const,
    },
    {
      id: "email",
      icon: <Mail className="h-4 w-4 text-[#E4C77C]" aria-hidden="true" />,
      title: t.contact.emailTitle,
      value: emailDisplay,
      href: `mailto:${emailDisplay}`,
      dir: "ltr" as const,
    },
    {
      id: "instagram",
      icon: <InstagramLogo className="h-5 w-5 text-[#E4405F]" />,
      title: t.contact.instagramTitle,
      value: instagramHandle,
      href: instagramHref,
      dir: "ltr" as const,
    },
    {
      id: "location",
      icon: <MapPin className="h-4 w-4 text-[#E4C77C]" aria-hidden="true" />,
      title: t.contact.locationTitle,
      value: t.contact.locationValue,
      href: undefined,
      dir: undefined,
    },
  ];

  return (
    <div className="min-h-screen bg-[#0B0D10] pt-36 pb-20 sm:pt-40">
      {/* Header */}
      <section className="relative border-b border-white/10 pb-12">
        <div className="pointer-events-none absolute inset-0 bg-dot-grid-subtle opacity-40" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.14em] text-[#E4C77C]">
            <EditableText cmsKey={`${lang}:contact.badge`} fallback={b.badge} label="Contact Badge" />
          </p>
          <h1 className="font-editorial mt-3 text-4xl font-medium text-[#F8F6F2] sm:text-5xl">
            <EditableText cmsKey={`${lang}:contact.heading`} fallback={b.heading} label="Contact Heading" />
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F8F6F2]/75 sm:text-base">
            <EditableText
              cmsKey={`${lang}:contact.subheading`}
              fallback={b.subheading}
              label="Contact Subheading"
              multiline
            />
          </p>
        </div>
      </section>

      {/* Main Split */}
      <section className="mx-auto max-w-6xl px-5 pt-12 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Direct Contact + Visit Perks */}
          <div className="space-y-4 lg:col-span-5">
            {contactCards.map((card) => {
              const inner = (
                <div className="lux-card flex items-start gap-4 border border-white/10 bg-[#14171D] p-5 hover:border-[#C8A24A]/55">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 bg-[#0B0D10]/70">
                    {card.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#F8F6F2]/55">{card.title}</p>
                    <p
                      dir={card.dir}
                      className="mt-1 truncate text-base font-medium tabular-nums text-[#F8F6F2]"
                    >
                      {card.value}
                    </p>
                  </div>
                </div>
              );

              return card.href ? (
                <a
                  key={card.id}
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  {inner}
                </a>
              ) : (
                <div key={card.id}>{inner}</div>
              );
            })}

            <div className="border border-[#C8A24A]/30 bg-[#14171D] p-5">
              <div className="flex items-center gap-2 text-xs font-medium text-[#E4C77C]">
                <Ruler className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.contact.hoursLabel}</span>
              </div>
              <p className="mt-1.5 text-sm text-[#F8F6F2]/85">{t.contact.hoursValue}</p>
              <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs text-[#F8F6F2]/75 sm:text-sm">
                {[b.perk1, b.perk2, b.perk3].map((perk) => (
                  <li key={perk} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A24A]"
                      aria-hidden="true"
                    />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Site-Visit Booking Card */}
          <div className="lg:col-span-7">
            <div className="border border-white/10 bg-[#14171D] p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-[#E4C77C]">
                <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{b.badge}</span>
              </div>
              <h2 className="font-editorial mt-2 text-2xl font-medium text-[#F8F6F2] sm:text-3xl">
                {b.heading}
              </h2>

              {readyBooking ? (
                <div className="mt-8 space-y-5 border border-[#C8A24A]/45 bg-[#0B0D10] p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#E4C77C]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-editorial text-xl font-medium text-[#F8F6F2]">
                        {b.readyTitle}
                      </h3>
                      <p className="mt-1 text-sm text-[#F8F6F2]/70">{b.readyDesc}</p>
                    </div>
                  </div>

                  <pre className="whitespace-pre-wrap border border-white/10 bg-[#14171D] p-4 font-sans text-xs leading-relaxed text-[#F8F6F2]/85 sm:text-sm">
                    {readyBooking.message}
                  </pre>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl(readyBooking.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lux-btn-gold inline-flex h-11 items-center gap-2 bg-[#C8A24A] px-6 text-sm font-semibold text-[#0B0D10] hover:bg-[#E4C77C]"
                    >
                      <WhatsAppLogo className="h-4 w-4" />
                      <span>{b.openWhatsAppBtn}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleDownloadCalendar}
                      className="lux-btn-outline inline-flex h-11 items-center gap-2 border border-[#C8A24A]/50 px-5 text-sm text-[#E4C77C] hover:border-[#E4C77C] hover:bg-[#C8A24A]/10"
                    >
                      <CalendarPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{b.calendarBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setReadyBooking(null);
                        setIcsNotice(false);
                      }}
                      className="lux-btn-outline h-11 border border-white/20 px-5 text-sm text-[#F8F6F2]/80 hover:border-[#C8A24A] hover:text-[#E4C77C]"
                    >
                      {b.editBtn}
                    </button>
                  </div>

                  {icsNotice && (
                    <p className="text-xs text-[#E4C77C]" role="status">
                      {b.icsDownloadedNotice}
                    </p>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-6" noValidate>
                  {/* Step 1: Area & Name */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block space-y-2">
                      <span className="text-xs font-medium text-[#F8F6F2]/85">
                        {b.nameLabel} *
                      </span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={b.namePlaceholder}
                        className="h-11 w-full border border-white/15 bg-[#0B0D10] px-3.5 text-sm text-[#F8F6F2] placeholder:text-[#F8F6F2]/35 transition-colors focus:border-[#C8A24A] focus:outline-none"
                      />
                    </label>

                    <label className="block space-y-2">
                      <span className="text-xs font-medium text-[#F8F6F2]/85">
                        {b.areaLabel} *
                      </span>
                      <select
                        value={selectedArea}
                        onChange={(e) => setSelectedArea(e.target.value)}
                        className="h-11 w-full border border-white/15 bg-[#0B0D10] px-3.5 text-sm text-[#F8F6F2] transition-colors focus:border-[#C8A24A] focus:outline-none"
                      >
                        {neighborhoods.map((area) => (
                          <option key={area} value={area}>
                            {area}
                          </option>
                        ))}
                        <option value={OTHER_AREA_VALUE}>{b.otherAreaOption}</option>
                      </select>
                    </label>
                  </div>

                  {selectedArea === OTHER_AREA_VALUE && (
                    <label className="block space-y-2">
                      <span className="text-xs font-medium text-[#F8F6F2]/85">
                        {b.otherAreaOption} *
                      </span>
                      <input
                        type="text"
                        required
                        value={customArea}
                        onChange={(e) => setCustomArea(e.target.value)}
                        placeholder={b.otherAreaPlaceholder}
                        className="h-11 w-full border border-white/15 bg-[#0B0D10] px-3.5 text-sm text-[#F8F6F2] placeholder:text-[#F8F6F2]/35 transition-colors focus:border-[#C8A24A] focus:outline-none"
                      />
                    </label>
                  )}

                  {/* Step 2: Date & Work Type */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block space-y-2">
                      <span className="text-xs font-medium text-[#F8F6F2]/85">
                        {b.dateLabel} *
                      </span>
                      <input
                        type="date"
                        required
                        min={getTodayStr()}
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className="h-11 w-full border border-white/15 bg-[#0B0D10] px-3.5 text-sm text-[#F8F6F2] transition-colors focus:border-[#C8A24A] focus:outline-none [color-scheme:dark]"
                      />
                    </label>

                    <label className="block space-y-2">
                      <span className="text-xs font-medium text-[#F8F6F2]/85">
                        {b.workTypeLabel}
                      </span>
                      <select
                        value={workType}
                        onChange={(e) => setWorkType(e.target.value)}
                        className="h-11 w-full border border-white/15 bg-[#0B0D10] px-3.5 text-sm text-[#F8F6F2] transition-colors focus:border-[#C8A24A] focus:outline-none"
                      >
                        {SERVICE_OFFERINGS.map((svc) => (
                          <option key={svc.id} value={svc.id}>
                            {lang === "ar"
                              ? svc.arTitle
                              : lang === "fa"
                                ? svc.faTitle
                                : svc.enTitle}
                          </option>
                        ))}
                        <option value={FULL_RENOVATION_VALUE}>
                          {b.fullRenovationOption}
                        </option>
                      </select>
                    </label>
                  </div>

                  {/* Step 3: Morning / Afternoon Slot Cards */}
                  <div className="space-y-2">
                    <span className="flex items-center gap-1.5 text-xs font-medium text-[#F8F6F2]/85">
                      <Clock className="h-3.5 w-3.5 text-[#E4C77C]" aria-hidden="true" />
                      <span>{b.slotLabel}</span>
                    </span>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {(
                        [
                          {
                            id: "morning" as TimeSlot,
                            title: b.morningTitle,
                            hours: b.morningHours,
                            Icon: Sun,
                          },
                          {
                            id: "afternoon" as TimeSlot,
                            title: b.afternoonTitle,
                            hours: b.afternoonHours,
                            Icon: Sunset,
                          },
                        ] as const
                      ).map(({ id, title, hours, Icon }) => {
                        const active = slot === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setSlot(id)}
                            aria-pressed={active}
                            className={`flex items-center gap-3.5 border p-4 text-start transition-colors ${
                              active
                                ? "border-[#E4C77C] bg-[#C8A24A]/15 text-[#F8F6F2]"
                                : "border-white/15 bg-[#0B0D10] text-[#F8F6F2]/75 hover:border-[#C8A24A]/50"
                            }`}
                          >
                            <div
                              className={`flex h-9 w-9 shrink-0 items-center justify-center border ${
                                active
                                  ? "border-[#E4C77C] bg-[#C8A24A]/20 text-[#E4C77C]"
                                  : "border-white/15 text-[#F8F6F2]/55"
                              }`}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold">{title}</p>
                              <p className="mt-0.5 text-xs opacity-75 tabular-nums">
                                {hours}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 4: Optional Notes */}
                  <label className="block space-y-2">
                    <span className="text-xs font-medium text-[#F8F6F2]/85">
                      {b.notesLabel}
                    </span>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={b.notesPlaceholder}
                      className="w-full resize-y border border-white/15 bg-[#0B0D10] p-3.5 text-sm text-[#F8F6F2] placeholder:text-[#F8F6F2]/35 transition-colors focus:border-[#C8A24A] focus:outline-none"
                    />
                  </label>

                  {error && (
                    <p role="alert" className="text-xs text-[#E4C77C]">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="lux-btn-gold inline-flex h-12 w-full items-center justify-center gap-2 bg-[#C8A24A] px-7 text-sm font-semibold text-[#0B0D10] hover:bg-[#E4C77C] sm:w-auto"
                    >
                      <WhatsAppLogo className="h-4 w-4" />
                      <span>{b.submitBtn}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
