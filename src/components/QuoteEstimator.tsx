import { Check, Ruler, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { buildWhatsAppUrl } from "../config";
import { useI18n } from "../lib/i18n";
import { Link } from "../lib/router";
import type { Language } from "../types";
import { AmbientCard } from "./AmbientCard";
import { WhatsAppLogo } from "./BrandIcons";

interface ServiceOption {
  id: string;
  label: Record<Language, string>;
  usesLinearMeters: boolean;
}

const SERVICE_OPTIONS: ServiceOption[] = [
  {
    id: "kitchen",
    label: { en: "Kitchen Cabinets", ar: "خزائن المطبخ", fa: "کابینت آشپزخانه" },
    usesLinearMeters: true,
  },
  {
    id: "closet",
    label: { en: "Custom Closet", ar: "خزانة (كلوزِت)", fa: "کمد و کلوزت" },
    usesLinearMeters: true,
  },
  {
    id: "dressing",
    label: { en: "Dressing Room", ar: "غرفة ملابس", fa: "دریسینگ روم" },
    usesLinearMeters: true,
  },
  {
    id: "tv-wall",
    label: { en: "TV Media Wall", ar: "جدار التلفزيون", fa: "تی‌وی وال" },
    usesLinearMeters: true,
  },
  {
    id: "entrance",
    label: { en: "Entrance Wall", ar: "جدار المدخل", fa: "دیوار ورودی" },
    usesLinearMeters: true,
  },
  {
    id: "coffee-bar",
    label: { en: "Coffee Bar & Pantry", ar: "ركن القهوة", fa: "کافی‌بار و پنتری" },
    usesLinearMeters: true,
  },
  {
    id: "kids-room",
    label: { en: "Kids Bedroom", ar: "غرفة أطفال", fa: "اتاق کودک/نوجوان" },
    usesLinearMeters: false,
  },
  {
    id: "majlis",
    label: { en: "Majlis Wall Paneling", ar: "ديكور المجلس", fa: "دکوراسیون مجلس" },
    usesLinearMeters: false,
  },
];

interface TierOption {
  id: string;
  label: Record<Language, string>;
  note: Record<Language, string>;
}

const FINISH_GRADES: TierOption[] = [
  {
    id: "mr-matte",
    label: { en: "Matte MDF", ar: "MDF مطفي", fa: "MDF مات" },
    note: { en: "Clean matte finish", ar: "تشطيب مطفي أنيق", fa: "پرداخت مات" },
  },
  {
    id: "uv-gloss",
    label: { en: "UV / Acrylic", ar: "أكريليك / UV", fa: "اکریلیک / UV" },
    note: { en: "Matte or glossy surface", ar: "سطح مطفي أو لامع", fa: "سطح مات یا براق" },
  },
  {
    id: "veneer",
    label: { en: "Natural Wood Veneer", ar: "قشرة خشب طبيعي", fa: "روکش چوب طبیعی" },
    note: { en: "Walnut / Oak finish", ar: "تشطيب جوز أو بلوط", fa: "طرح گردو یا بلوط" },
  },
];

const HARDWARE_PACKAGES: TierOption[] = [
  {
    id: "standard",
    label: { en: "Standard Soft-Close", ar: "مفصلات إغلاق ناعم", fa: "آرام‌بند استاندارد" },
    note: { en: "Concealed hinges", ar: "مفصلات مخفية", fa: "لولاهای مخفی" },
  },
  {
    id: "soft-led",
    label: { en: "Soft-Close + LED", ar: "إغلاق ناعم + إضاءة LED", fa: "آرام‌بند + نور LED" },
    note: { en: "Integrated interior lighting", ar: "إضاءة داخلية مدمجة", fa: "نورپردازی داخلی یکپارچه" },
  },
  {
    id: "signature",
    label: { en: "Glass & Organizers", ar: "زجاج ومنظمات داخلية", fa: "شیشه و اکسسوری داخلی" },
    note: { en: "Aluminum frames & accessories", ar: "إطارات ألمنيوم وإكسسوارات", fa: "فریم آلومینیوم و اکسسوری" },
  },
];

const COPY: Record<
  Language,
  {
    heading: string;
    description: string;
    selectService: string;
    approxLength: string;
    preferredFinish: string;
    lightingHardware: string;
    metersUnit: string;
    notSure: string;
    optionalLabel: string;
    quoteTitle: string;
    quoteMessage: string;
    whatsappCta: string;
    contactCta: string;
    selectedSummary: string;
  }
> = {
  en: {
    heading: "Request a Custom Quote",
    description: "Choose your options and send them to us on WhatsApp.",
    selectService: "Select Service",
    approxLength: "Approximate Length",
    preferredFinish: "Preferred Finish",
    lightingHardware: "Lighting & Hardware",
    metersUnit: "linear meters",
    notSure: "Not sure",
    optionalLabel: "Optional",
    quoteTitle: "Contact us for a quote",
    quoteMessage:
      "Every project is priced according to exact dimensions, selected materials, and design scope.",
    whatsappCta: "Send Request on WhatsApp",
    contactCta: "Contact us",
    selectedSummary: "Your Selection",
  },
  ar: {
    heading: "اطلب عرض سعر مخصّص",
    description: "اختر خياراتك وأرسلها لنا عبر واتساب.",
    selectService: "اختر الخدمة",
    approxLength: "الطول التقريبي",
    preferredFinish: "التشطيب المفضّل",
    lightingHardware: "الإضاءة والإكسسوارات",
    metersUnit: "متر طولي",
    notSure: "غير متأكد",
    optionalLabel: "اختياري",
    quoteTitle: "تواصل معنا للحصول على عرض سعر",
    quoteMessage:
      "يتم تحديد التكلفة بدقة بناءً على المقاسات الفعلية والخامات المختارة ونطاق التصميم.",
    whatsappCta: "أرسل الطلب عبر واتساب",
    contactCta: "اتصل بنا",
    selectedSummary: "ملخص اختياراتك",
  },
  fa: {
    heading: "درخواست برآورد قیمت اختصاصی",
    description: "گزینه‌های خود را انتخاب کنید و از طریق واتساپ برای ما ارسال کنید.",
    selectService: "انتخاب خدمت",
    approxLength: "طول تقریبی",
    preferredFinish: "نوع روکش",
    lightingHardware: "نورپردازی و یراق‌آلات",
    metersUnit: "متر طول",
    notSure: "مطمئن نیستم",
    optionalLabel: "اختیاری",
    quoteTitle: "برای دریافت قیمت با ما تماس بگیرید",
    quoteMessage:
      "قیمت نهایی بر اساس ابعاد دقیق، متریال انتخابی و جزئیات طراحی محاسبه می‌شود.",
    whatsappCta: "ارسال درخواست به واتساپ",
    contactCta: "تماس با ما",
    selectedSummary: "خلاصه انتخاب‌های شما",
  },
};

export function QuoteEstimator() {
  const { lang } = useI18n();
  const c = COPY[lang];

  const [serviceId, setServiceId] = useState<string>(SERVICE_OPTIONS[0].id);
  const [meters, setMeters] = useState<number>(5);
  const [lengthNotSure, setLengthNotSure] = useState<boolean>(false);
  const [finishId, setFinishId] = useState<string>(FINISH_GRADES[1].id);
  const [hardwareId, setHardwareId] = useState<string>(HARDWARE_PACKAGES[1].id);

  const selectedService =
    SERVICE_OPTIONS.find((s) => s.id === serviceId) ?? SERVICE_OPTIONS[0];
  const selectedFinish =
    FINISH_GRADES.find((f) => f.id === finishId) ?? FINISH_GRADES[0];
  const selectedHardware =
    HARDWARE_PACKAGES.find((h) => h.id === hardwareId) ?? HARDWARE_PACKAGES[0];

  const showLength = selectedService.usesLinearMeters;

  const lengthSummaryText = useMemo(() => {
    if (lengthNotSure) return c.notSure;
    if (lang === "ar") return `${meters} متر`;
    if (lang === "fa") return `${meters} متر`;
    return `${meters}m`;
  }, [lang, lengthNotSure, meters, c.notSure]);

  const waMessage = useMemo(() => {
    if (lang === "ar") {
      const lines = [
        "مرحباً فن التصميم المتميّز، أرغب في الحصول على عرض سعر لمشروعي:",
        "",
        `الخدمة: ${selectedService.label.ar}`,
      ];
      if (showLength) {
        lines.push(`الطول التقريبي: ${lengthNotSure ? "غير متأكد" : `${meters} متر`}`);
      }
      lines.push(
        `التشطيب: ${selectedFinish.label.ar}`,
        `الإكسسوارات والإضاءة: ${selectedHardware.label.ar}`
      );
      return lines.join("\n");
    }
    if (lang === "fa") {
      const lines = [
        "سلام هنر طراحی متمایز، مایل به دریافت پیش‌فاکتور دقیق بر اساس انتخاب زیر هستم:",
        "",
        `خدمت: ${selectedService.label.fa}`,
      ];
      if (showLength) {
        lines.push(`طول تقریبی: ${lengthNotSure ? "مطمئن نیستم" : `${meters} متر`}`);
      }
      lines.push(
        `نوع روکش: ${selectedFinish.label.fa}`,
        `یراق‌آلات و نور: ${selectedHardware.label.fa}`
      );
      return lines.join("\n");
    }
    const lines = [
      "Hello Outstanding Design Art, I would like to request a quote for my project:",
      "",
      `Service: ${selectedService.label.en}`,
    ];
    if (showLength) {
      lines.push(`Approx. Length: ${lengthNotSure ? "Not sure" : `${meters}m`}`);
    }
    lines.push(
      `Preferred Finish: ${selectedFinish.label.en}`,
      `LED & Hardware: ${selectedHardware.label.en}`
    );
    return lines.join("\n");
  }, [lang, selectedService, showLength, lengthNotSure, meters, selectedFinish, selectedHardware]);

  const formatStepNum = (n: number) => `0${n}.`;
  const finishStepNum = showLength ? 3 : 2;
  const hardwareStepNum = showLength ? 4 : 3;

  return (
    <section
      id="estimator"
      className="relative border-t border-white/10 bg-[#090A0D] py-16 text-[#F5F2EB] sm:py-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-50" />
      <div
        className="pointer-events-none absolute top-0 end-1/4 h-[360px] w-[360px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(212,175,55,0.12), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2
            className="font-editorial text-3xl font-medium text-[#F5F2EB] sm:text-5xl"
            style={{ textWrap: "balance" }}
          >
            {c.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#D8D4CB] sm:text-lg">
            {c.description}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Configurator Steps */}
          <div className="space-y-8 border border-white/10 bg-[#121418] p-6 sm:p-8 lg:col-span-8">
            {/* Step 1: Service */}
            <div>
              <p className="text-sm font-semibold text-[#E8CC7D]">
                {formatStepNum(1)} {c.selectService}
              </p>
              <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {SERVICE_OPTIONS.map((svc) => {
                  const active = svc.id === serviceId;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => setServiceId(svc.id)}
                      aria-pressed={active}
                      className={`border px-3 py-3 text-start text-sm font-medium transition-all duration-200 ${
                        active
                          ? "border-[#E8CC7D] bg-[#D4AF37]/15 text-[#E8CC7D]"
                          : "border-white/15 bg-[#090A0D]/70 text-[#E5E2DB] hover:border-white/30 hover:text-[#F5F2EB]"
                      }`}
                    >
                      {svc.label[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Optional Length Slider (shown only for services measured in linear metres) */}
            {showLength && (
              <div className="border-t border-white/10 pt-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="flex items-center gap-2 text-sm font-semibold text-[#E8CC7D]">
                    <Ruler className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {formatStepNum(2)} {c.approxLength}{" "}
                      <span className="font-normal text-[#C9C5BC]">({c.optionalLabel})</span>
                    </span>
                  </p>
                  <div className="flex items-center gap-3">
                    {!lengthNotSure && (
                      <p className="tabular-nums text-lg font-semibold text-[#F5F2EB]">
                        {meters}{" "}
                        <span className="text-sm font-normal text-[#C9C5BC]">{c.metersUnit}</span>
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => setLengthNotSure((prev) => !prev)}
                      aria-pressed={lengthNotSure}
                      className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                        lengthNotSure
                          ? "border-[#E8CC7D] bg-[#D4AF37]/18 text-[#E8CC7D]"
                          : "border-white/20 bg-[#090A0D]/70 text-[#E5E2DB] hover:border-[#E8CC7D]/70"
                      }`}
                    >
                      {c.notSure}
                    </button>
                  </div>
                </div>
                <div className={lengthNotSure ? "mt-4 opacity-40" : "mt-4"}>
                  <input
                    type="range"
                    min={2}
                    max={12}
                    step={0.5}
                    value={meters}
                    disabled={lengthNotSure}
                    onChange={(e) => {
                      setLengthNotSure(false);
                      setMeters(Number(e.target.value));
                    }}
                    aria-label={c.approxLength}
                    className="h-1.5 w-full cursor-pointer appearance-none bg-white/20 accent-[#D4AF37] disabled:cursor-not-allowed"
                  />
                  <div
                    className="mt-2 flex justify-between text-sm tabular-nums text-[#C9C5BC]"
                    dir="ltr"
                  >
                    <span>2m</span>
                    <span>4m</span>
                    <span>6m</span>
                    <span>8m</span>
                    <span>10m</span>
                    <span>12m</span>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3 (or 2): Finish Grade */}
            <div className="border-t border-white/10 pt-7">
              <p className="text-sm font-semibold text-[#E8CC7D]">
                {formatStepNum(finishStepNum)} {c.preferredFinish}
              </p>
              <div className="mt-3.5 grid gap-3 sm:grid-cols-3">
                {FINISH_GRADES.map((tier) => {
                  const active = tier.id === finishId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setFinishId(tier.id)}
                      aria-pressed={active}
                      className={`flex flex-col items-start border p-4 text-start transition-all duration-200 ${
                        active
                          ? "border-[#E8CC7D] bg-[#D4AF37]/14"
                          : "border-white/15 bg-[#090A0D]/60 hover:border-white/30"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span
                          className={`text-sm font-semibold ${
                            active ? "text-[#E8CC7D]" : "text-[#F5F2EB]"
                          }`}
                        >
                          {tier.label[lang]}
                        </span>
                        {active && <Check className="h-4 w-4 shrink-0 text-[#E8CC7D]" />}
                      </div>
                      <span className="mt-1.5 text-sm leading-snug text-[#C9C5BC]">
                        {tier.note[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4 (or 3): LED & Hardware */}
            <div className="border-t border-white/10 pt-7">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#E8CC7D]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>
                  {formatStepNum(hardwareStepNum)} {c.lightingHardware}
                </span>
              </p>
              <div className="mt-3.5 grid gap-3 sm:grid-cols-3">
                {HARDWARE_PACKAGES.map((pkg) => {
                  const active = pkg.id === hardwareId;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setHardwareId(pkg.id)}
                      aria-pressed={active}
                      className={`flex flex-col items-start border p-4 text-start transition-all duration-200 ${
                        active
                          ? "border-[#E8CC7D] bg-[#D4AF37]/14"
                          : "border-white/15 bg-[#090A0D]/60 hover:border-white/30"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span
                          className={`text-sm font-semibold ${
                            active ? "text-[#E8CC7D]" : "text-[#F5F2EB]"
                          }`}
                        >
                          {pkg.label[lang]}
                        </span>
                        {active && <Check className="h-4 w-4 shrink-0 text-[#E8CC7D]" />}
                      </div>
                      <span className="mt-1.5 text-sm leading-snug text-[#C9C5BC]">
                        {pkg.note[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quote Request Output Panel */}
          <div className="lg:col-span-4">
            <AmbientCard className="border border-[#D4AF37]/45 bg-[#121418] p-7 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]">
              <div className="border-b border-white/10 pb-6">
                <p className="font-editorial text-3xl font-medium text-[#E8CC7D] sm:text-4xl">
                  {c.quoteTitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#E5E2DB]">
                  {c.quoteMessage}
                </p>
              </div>

              <div className="mt-5 space-y-2.5 text-sm">
                <p className="font-semibold text-[#D8D4CB]">{c.selectedSummary}</p>
                <div className="flex justify-between gap-3 border-b border-white/10 pb-2">
                  <span className="text-[#F5F2EB]">{selectedService.label[lang]}</span>
                  {showLength && (
                    <span className="shrink-0 tabular-nums font-medium text-[#E8CC7D]">
                      {lengthSummaryText}
                    </span>
                  )}
                </div>
                <div className="flex justify-between gap-2 border-b border-white/10 pb-2">
                  <span className="text-[#E5E2DB]">{selectedFinish.label[lang]}</span>
                </div>
                <div className="flex justify-between gap-2 pb-1">
                  <span className="text-[#E5E2DB]">{selectedHardware.label[lang]}</span>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <a
                  href={buildWhatsAppUrl(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lux-btn-gold flex h-12 w-full items-center justify-center gap-2.5 bg-[#D4AF37] px-6 text-sm font-semibold text-[#090A0D] hover:bg-[#E8CC7D]"
                >
                  <WhatsAppLogo className="h-4 w-4 shrink-0" />
                  <span>{c.whatsappCta}</span>
                </a>
                <Link
                  to="/contact"
                  className="flex w-full items-center justify-center py-1 text-sm font-medium text-[#E8CC7D] underline underline-offset-4 transition-colors hover:text-[#F5F2EB]"
                >
                  {c.contactCta}
                </Link>
              </div>
            </AmbientCard>
          </div>
        </div>
      </div>
    </section>
  );
}
