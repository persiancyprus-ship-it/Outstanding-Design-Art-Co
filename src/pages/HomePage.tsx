import { ArrowLeft, ArrowRight, Box, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { STUDIO_MEDIA } from "../assets";
import { ArchitecturalImage } from "../components/ArchitecturalImage";
import { BeforeAfterSlider } from "../components/BeforeAfterSlider";
import { WhatsAppLogo } from "../components/BrandIcons";
import { EditableText } from "../components/EditableText";
import { FaqAccordion } from "../components/FaqAccordion";
import { InteractiveHotspotImage } from "../components/InteractiveHotspotImage";
import { QuoteEstimator } from "../components/QuoteEstimator";
import { ScrollReveal } from "../components/ScrollReveal";
import { buildWhatsAppUrl } from "../config";
import { getProjectsByLang } from "../data/projects";
import { HOTSPOT_SHOWCASE_SCENES } from "../data/showroomExtras";
import { STUDIO_COPY, STUDIO_MODELS, type StudioModelId } from "../data/studioCatalog";
import { CATEGORY_LIST } from "../data/translations";
import { useCms } from "../lib/cms";
import { useI18n } from "../lib/i18n";
import { Link } from "../lib/router";
import type { ProjectCategoryKey } from "../types";

const PROJECT_FILTERS: {
  key: "all" | ProjectCategoryKey;
  label: { en: string; ar: string; fa: string };
}[] = [
  { key: "all", label: { en: "All", ar: "الكل", fa: "همه" } },
  { key: "closet", label: { en: "Closet", ar: "الخزائن", fa: "کلوزت" } },
  { key: "tv-stand", label: { en: "TV Wall", ar: "جدار التلفاز", fa: "تی‌وی وال" } },
  { key: "entrance-wall", label: { en: "Entrance Wall", ar: "المداخل", fa: "دیوار ورودی" } },
];

const RECENT_SERVICE_LABELS: Record<
  ProjectCategoryKey,
  { en: string; ar: string; fa: string }
> = {
  closet: { en: "Closet", ar: "خزانة", fa: "کلوزت" },
  "tv-stand": { en: "TV Wall", ar: "جدار التلفاز", fa: "تی‌وی وال" },
  "entrance-wall": { en: "Entrance Wall", ar: "جدار المدخل", fa: "دیوار ورودی" },
  "kitchen-cabinets": { en: "Kitchen", ar: "مطبخ", fa: "آشپزخانه" },
  "dressing-room": { en: "Dressing Room", ar: "غرفة ملابس", fa: "دریسینگ روم" },
  "coffee-bar": { en: "Coffee Bar", ar: "ركن القهوة", fa: "کافی‌بار" },
  "boys-room": { en: "Boys Room", ar: "غرفة أولاد", fa: "اتاق پسرانه" },
  "girls-room": { en: "Girls Room", ar: "غرفة بنات", fa: "اتاق دخترانه" },
};

function getAreaName(location: string): string {
  return location.split(/[,،]/)[0]?.trim() || location.trim();
}

const HERO_SLIDES = [
  {
    src: "/assets/aistudio/Ultra-luxury_kitchen_website_banner_baef1f38_1d91fdd6.jpg",
    alt: {
      en: "Luxury dark walnut kitchen interior overlooking the coast at dusk",
      ar: "تصميم مطبخ فاخر من خشب الجوز الداكن مطل على الساحل عند الغسق",
      fa: "آشپزخانه لوکس با چوب گردوی تیره و چشم‌انداز ساحلی در غروب",
    },
  },
  {
    src: "/assets/aistudio/Luxury_website_banner_design_013a40af_5e180644.jpg",
    alt: {
      en: "Luxury dark wood architectural living room with illuminated shelving at sunset",
      ar: "تصميم غرفة معيشة فاخرة من الخشب الداكن مع رفوف مضاءة عند الغروب",
      fa: "نشیمن لوکس با دیوارکوب چوب تیره و قفسه‌های نورپردازی‌شده در غروب",
    },
  },
] as const;

const STUDIO_MODEL_PREVIEW_IMAGES: Record<StudioModelId, string> = {
  closet: STUDIO_MEDIA.closetLuxury,
  kitchen: STUDIO_MEDIA.kitchenLuxury,
  "tv-wall": STUDIO_MEDIA.tvWall,
};

function CrosshairCorners() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -start-2 font-mono text-[11px] leading-none text-[#E8CC7D]/45"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 -end-2 font-mono text-[11px] leading-none text-[#E8CC7D]/45"
      >
        +
      </span>
    </>
  );
}

export function HomePage() {
  const { t, lang, isRTL } = useI18n();
  const {
    applyProjectOverrides,
    applyCategoryOverrides,
  } = useCms();
  const [parallaxY, setParallaxY] = useState(0);
  const [heroSlide, setHeroSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [hotspotSceneId, setHotspotSceneId] = useState<string>(HOTSPOT_SHOWCASE_SCENES[0].id);
  const [previewModelId, setPreviewModelId] = useState<StudioModelId>(STUDIO_MODELS[0].id);
  const [projectFilter, setProjectFilter] = useState<"all" | ProjectCategoryKey>("all");
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const projects = applyProjectOverrides(getProjectsByLang(lang), lang);
  const categories = applyCategoryOverrides(CATEGORY_LIST);
  const showcaseProjects = (() => {
    if (projectFilter !== "all") {
      return projects.filter((p) => p.categoryKey === projectFilter).slice(0, 8);
    }
    const pool = [...projects.filter((p) => p.featured), ...projects];
    const picked: typeof projects = [];
    const seenIds = new Set<string>();
    const seenCategories = new Set<string>();
    for (const p of pool) {
      if (picked.length >= 8) break;
      if (!seenCategories.has(p.categoryKey) && !seenIds.has(p.id)) {
        picked.push(p);
        seenCategories.add(p.categoryKey);
        seenIds.add(p.id);
      }
    }
    for (const p of pool) {
      if (picked.length >= 8) break;
      if (!seenIds.has(p.id)) {
        picked.push(p);
        seenIds.add(p.id);
      }
    }
    return picked;
  })();
  const activeHotspotScene =
    HOTSPOT_SHOWCASE_SCENES.find((s) => s.id === hotspotSceneId) ?? HOTSPOT_SHOWCASE_SCENES[0];
  const activeStudioModel =
    STUDIO_MODELS.find((m) => m.id === previewModelId) ?? STUDIO_MODELS[0];

  const DirArrow = isRTL ? ArrowLeft : ArrowRight;

  const updateCarouselButtons = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    if (maxScroll <= 4) {
      setCanScrollLeft(false);
      setCanScrollRight(false);
      return;
    }
    if (isRTL) {
      setCanScrollRight(el.scrollLeft < -4);
      setCanScrollLeft(el.scrollLeft > -maxScroll + 4);
    } else {
      setCanScrollLeft(el.scrollLeft > 4);
      setCanScrollRight(el.scrollLeft < maxScroll - 4);
    }
  }, [isRTL]);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: "auto" });
    const raf = requestAnimationFrame(updateCarouselButtons);
    window.addEventListener("resize", updateCarouselButtons);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateCarouselButtons);
    };
  }, [projectFilter, showcaseProjects.length, isRTL, updateCarouselButtons]);

  const scrollProjects = (direction: "left" | "right") => {
    const el = carouselRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const styles = window.getComputedStyle(el);
    const gap = parseFloat(styles.columnGap || styles.gap || "16") || 16;
    const step = firstCard ? firstCard.getBoundingClientRect().width + gap : el.clientWidth * 0.8;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setParallaxY(Math.min(window.scrollY * 0.2, 130));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || heroPaused) return;
    const timer = window.setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [heroPaused]);

  const goPrevSlide = () =>
    setHeroSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNextSlide = () => setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);

  const waHref = buildWhatsAppUrl(
    lang === "ar"
      ? "مرحباً فن التصميم المتميّز، أرغب في حجز استشارة تصميم داخلي لمشروعي في مسقط."
      : lang === "fa"
        ? "سلام هنر طراحی متمایز، مایل به رزرو مشاوره طراحی داخلی برای پروژه‌ام در مسقط هستم."
        : "Hello Outstanding Design Art, I would like to book an interior design consultation in Muscat."
  );

  return (
    <div className="bg-[#090A0D] text-[#F5F2EB]">
      {/* 1. Cinematic Full-Bleed Architectural Hero (2-Slide Real Project Photo Slider) */}
      <section
        className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#090A0D] pt-36 pb-20 sm:pt-40"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        aria-roledescription="carousel"
        aria-label={t.brand}
      >
        {/* Parallax 2-slide real project backdrop */}
        <div
          className="absolute inset-0 will-change-transform"
          style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
        >
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === heroSlide ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
              aria-hidden={idx !== heroSlide}
            >
              <img
                src={slide.src}
                alt={slide.alt[lang]}
                loading={idx === 0 ? "eager" : "lazy"}
                className="h-full w-full object-cover object-center brightness-[1.2]"
              />
            </div>
          ))}
        </div>

        {/* Light edge fades so the brighter banner image stays crisp */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090A0D]/30 via-transparent to-[#090A0D]/50" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="relative max-w-2xl">
            {/* Darker feathered backdrop strictly behind the text block */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-10 -inset-y-8 rounded-[48px] bg-gradient-to-r from-[#090A0D]/82 via-[#090A0D]/72 to-[#090A0D]/30 blur-2xl rtl:bg-gradient-to-l sm:-inset-x-14 sm:-inset-y-10"
            />
            <div className="relative z-10">
            <h1
              className="font-editorial font-medium leading-[1.06] text-[#F5F2EB] drop-shadow-[0_2px_18px_rgba(0,0,0,0.8)]"
              style={{
                fontSize: "clamp(2.65rem, 6vw, 4.9rem)",
                textWrap: "balance",
              }}
            >
              <EditableText
                cmsKey={`${lang}:hero.headline`}
                fallback={t.hero.headline}
                label="Hero Headline"
              />
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F5F2EB] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-lg">
              <EditableText
                cmsKey={`${lang}:hero.subheadline`}
                fallback={t.hero.subheadline}
                label="Hero Subheadline"
                multiline
              />
            </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                to="/services"
                className="lux-btn-gold inline-flex h-12 items-center gap-2.5 rounded-full bg-[#D4AF37] px-7 text-sm font-semibold text-[#090A0D] hover:bg-[#E8CC7D]"
              >
                <EditableText
                  cmsKey={`${lang}:hero.primaryCta`}
                  fallback={t.hero.primaryCta}
                  label="Hero Primary CTA"
                />
                <DirArrow className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#estimator"
                className="lux-btn-outline inline-flex h-12 items-center gap-2 rounded-full border border-white/25 bg-[#090A0D]/55 px-6 text-sm font-medium text-[#F5F2EB] backdrop-blur-md hover:border-[#E8CC7D] hover:text-[#E8CC7D]"
              >
                <span>
                  {lang === "ar"
                    ? "اطلب عرض سعر"
                    : lang === "fa"
                      ? "درخواست قیمت"
                      : "Request a Quote"}
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* 2-Slide Controls (Bottom Center) */}
        <div
          dir="ltr"
          className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/15 bg-[#090A0D]/65 px-3 py-1.5 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={goPrevSlide}
            aria-label="Previous slide"
            className="flex h-6 w-6 items-center justify-center rounded-full text-[#F5F2EB]/75 transition-colors hover:text-[#E8CC7D]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setHeroSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                aria-current={idx === heroSlide ? "true" : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === heroSlide
                    ? "w-7 bg-[#E8CC7D]"
                    : "w-2 bg-white/35 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={goNextSlide}
            aria-label="Next slide"
            className="flex h-6 w-6 items-center justify-center rounded-full text-[#F5F2EB]/75 transition-colors hover:text-[#E8CC7D]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 2. Our Featured Services (Light #F5F4F1 — 6 White 4:3 Cards) */}
      <section className="relative border-t border-[#1C1B1A]/10 bg-[#F5F4F1] py-8 text-[#1C1B1A] sm:py-10">
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <ScrollReveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <h2 className="font-editorial text-3xl font-medium tracking-tight text-[#1C1B1A] sm:text-4xl">
                  <EditableText
                    cmsKey={`${lang}:servicesHome.headingFeatured`}
                    fallback={
                      lang === "ar"
                        ? "خدماتنا المميزة"
                        : lang === "fa"
                          ? "خدمات ویژه ما"
                          : "Our Featured Services"
                    }
                    label="Services Heading"
                  />
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-[#7A5C1E] bg-transparent px-6 text-xs font-semibold text-[#7A5C1E] transition-colors duration-300 hover:bg-[#7A5C1E] hover:text-white ltr:text-[11px] ltr:uppercase ltr:tracking-[0.16em]"
              >
                <EditableText
                  cmsKey={`${lang}:servicesHome.viewAllFeatured`}
                  fallback={
                    lang === "ar"
                      ? "عرض جميع خدماتنا"
                      : lang === "fa"
                        ? "مشاهده همه خدمات ما"
                        : "View All Our Services"
                  }
                  label="Services View All"
                />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(
              [
                {
                  key: "kitchen-cabinets",
                  to: "/projects?category=kitchen-cabinets",
                  title: {
                    en: "Kitchen Cabinets",
                    ar: "خزائن المطبخ",
                    fa: "کابینت آشپزخانه",
                  },
                },
                {
                  key: "closet",
                  to: "/projects?category=closet",
                  title: {
                    en: "Closet",
                    ar: "الخزانة (الكُلوزِت)",
                    fa: "کلوزت و کمد دیواری",
                  },
                },
                {
                  key: "dressing-room",
                  to: "/projects?category=dressing-room",
                  title: {
                    en: "Dressing Room",
                    ar: "غرفة الملابس",
                    fa: "اتاق لباس",
                  },
                },
                {
                  key: "coffee-bar",
                  to: "/projects?category=coffee-bar",
                  title: {
                    en: "Coffee Bar",
                    ar: "ركن القهوة",
                    fa: "کافی‌بار خانگی",
                  },
                },
                {
                  key: "entrance-wall",
                  to: "/projects?category=entrance-wall",
                  title: {
                    en: "Entrance Wall",
                    ar: "جدار المدخل",
                    fa: "دیوار ورودی",
                  },
                },
                {
                  key: "boys-room",
                  to: "/projects?category=boys-room",
                  title: {
                    en: "Girls & Boys Room",
                    ar: "غرف البنات والأولاد",
                    fa: "اتاق دخترانه و پسرانه",
                  },
                },
              ] as const
            ).map((item, idx) => {
              const cat = categories.find((c) => c.key === item.key);
              const title = item.title[lang];
              const previewImage = cat?.previewImage ?? STUDIO_MEDIA.closetLuxury;

              return (
                <ScrollReveal key={item.key} delay={idx * 45} className="h-full">
                  <Link
                    to={item.to}
                    className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#1C1B1A]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7A5C1E]/40 hover:shadow-md"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#ECEAE4]">
                      <ArchitecturalImage
                        src={previewImage}
                        cmsKey={`category-preview:${item.key}`}
                        alt={title}
                        fallbackLabel={title}
                        className="h-full w-full"
                        imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                      <h3 className="font-editorial text-lg font-medium leading-snug text-[#1C1B1A] transition-colors duration-300 group-hover:text-[#7A5C1E] sm:text-xl">
                        <EditableText
                          cmsKey={`${lang}:featuredService.${item.key}.title`}
                          fallback={title}
                          label={`Service Title: ${title}`}
                        />
                      </h3>
                      <DirArrow
                        className="h-4 w-4 shrink-0 text-[#7A5C1E]/60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[#7A5C1E] rtl:group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Recent Projects — Asymmetric Editorial Showcase + Minimal Filter Tabs */}
      <section className="relative border-t border-white/10 bg-[#090A0D] py-14 text-[#F5F2EB] sm:py-16">
        <div className="pointer-events-none absolute inset-0 bg-dot-grid-subtle opacity-35" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <ScrollReveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-editorial text-3xl font-medium text-[#F5F2EB] sm:text-4xl">
                  <EditableText
                    cmsKey={`${lang}:recentHome.heading`}
                    fallback={t.recentHome.heading}
                    label="Recent Projects Heading"
                  />
                </h2>
                <p className="mt-2 text-sm text-[#C7C3BA] sm:text-base">
                  {lang === "ar"
                    ? "شاهد المشاريع التي أنجزناها. افتح أي مشروع لمزيد من الصور."
                    : lang === "fa"
                      ? "پروژه‌های اجراشده ما را ببینید. برای تصاویر بیشتر روی یکی کلیک کنید."
                      : "See projects we've completed. Open one for more photos."}
                </p>
              </div>
              <Link
                to={
                  projectFilter === "all"
                    ? "/projects"
                    : `/projects?category=${projectFilter}`
                }
                className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#D4AF37]/55 bg-transparent px-5 text-xs font-semibold text-[#E8CC7D] transition-colors duration-300 hover:bg-[#D4AF37] hover:text-[#090A0D] ltr:uppercase ltr:tracking-[0.14em]"
              >
                <EditableText
                  cmsKey={`${lang}:recentHome.viewAll`}
                  fallback={t.recentHome.viewAll}
                  label="Recent Projects CTA"
                />
                <DirArrow className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Minimal underline category filter bar + left/right carousel arrows */}
            <div className="mt-7 flex items-end justify-between gap-4 border-b border-white/10">
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-6"
              >
                {PROJECT_FILTERS.map((filter) => {
                  const isActive = projectFilter === filter.key;
                  return (
                    <button
                      key={filter.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setProjectFilter(filter.key)}
                      className={`-mb-px border-b-2 pb-3 text-xs font-medium transition-colors duration-200 sm:text-sm ${
                        isActive
                          ? "border-[#D4AF37] text-[#E8CC7D]"
                          : "border-transparent text-[#F5F2EB]/60 hover:text-[#F5F2EB]"
                      }`}
                    >
                      {filter.label[lang]}
                    </button>
                  );
                })}
              </div>

              <div dir="ltr" className="mb-2 flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollProjects("left")}
                  disabled={!canScrollLeft}
                  aria-label={lang === "ar" ? "تمرير إلى اليسار" : lang === "fa" ? "اسکرول به چپ" : "Scroll left"}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-transparent text-[#F5F2EB] transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#E8CC7D] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-white/15 disabled:hover:text-[#F5F2EB]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollProjects("right")}
                  disabled={!canScrollRight}
                  aria-label={lang === "ar" ? "تمرير إلى اليمين" : lang === "fa" ? "اسکرول به راست" : "Scroll right"}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-transparent text-[#F5F2EB] transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#E8CC7D] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-white/15 disabled:hover:text-[#F5F2EB]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </ScrollReveal>

          {showcaseProjects.length > 0 && (
            <div
              ref={carouselRef}
              onScroll={updateCarouselButtons}
              className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none] motion-safe:scroll-smooth sm:gap-6 [&::-webkit-scrollbar]:hidden"
            >
              {showcaseProjects.map((project) => {
                const serviceLabel =
                  RECENT_SERVICE_LABELS[project.categoryKey]?.[lang] ?? project.category;
                const areaName = getAreaName(project.location);
                return (
                  <Link
                    key={project.id}
                    to={`/projects/${project.slug}`}
                    className="group flex w-[78%] shrink-0 snap-start flex-col sm:w-[44%] lg:w-[29.5%]"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#121418]">
                      <ArchitecturalImage
                        src={project.coverImage}
                        cmsKey={`project-cover:${project.id}`}
                        alt={project.title}
                        fallbackLabel={project.category}
                        fallbackTitle={project.title}
                        className="h-full w-full"
                        imgClassName="motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="mt-3.5">
                      <h3 className="font-editorial text-[17px] font-medium leading-snug text-[#F5F2EB] transition-colors duration-300 group-hover:text-[#E8CC7D] sm:text-[18px]">
                        {serviceLabel}
                      </h3>
                      <p className="mt-0.5 text-[14px] leading-snug text-[#C7C3BA]">
                        {areaName}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 4. Interactive "Design vs. Reality" Before & After Comparison Slider */}
      <BeforeAfterSlider />

      {/* 5. Interactive 3D Material Studio Showcase (Warm Alabaster Spotlight) */}
      <section className="relative border-t border-black/10 bg-[#F5F2EB] py-16 text-[#090A0D] sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-light-grid opacity-55" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <ScrollReveal>
            <div className="grid overflow-hidden border border-black/12 bg-white shadow-[0_22px_56px_rgba(9,10,13,0.08)] lg:grid-cols-12">
              {/* Visual Preview Pane */}
              <div className="relative min-h-[300px] bg-[#121418] sm:min-h-[380px] lg:col-span-6">
                <ArchitecturalImage
                  src={STUDIO_MODEL_PREVIEW_IMAGES[activeStudioModel.id]}
                  alt={activeStudioModel.label[lang]}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A0D]/55 via-transparent to-transparent" />

                {/* Top Model Switcher */}
                <div className="absolute inset-x-4 top-4 flex flex-wrap items-center gap-2">
                  {STUDIO_MODELS.map((model) => {
                    const selected = model.id === activeStudioModel.id;
                    return (
                      <button
                        key={model.id}
                        type="button"
                        onClick={() => setPreviewModelId(model.id)}
                        className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold backdrop-blur-md transition-all duration-200 ${
                          selected
                            ? "bg-[#D4AF37] text-[#090A0D] shadow-md"
                            : "border border-white/25 bg-[#090A0D]/65 text-[#F5F2EB] hover:border-[#E8CC7D] hover:text-[#E8CC7D]"
                        }`}
                      >
                        {model.shortLabel[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Copy & Studio CTA */}
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6">
                <h2
                  className="font-editorial text-3xl font-medium text-[#090A0D] sm:text-4xl"
                  style={{ textWrap: "balance" }}
                >
                  <EditableText
                    cmsKey={`${lang}:studio.teaserTitle`}
                    fallback={STUDIO_COPY[lang].homeTeaserTitle}
                    label="3D Studio Teaser Title"
                  />
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#090A0D]/72 sm:text-base">
                  <EditableText
                    cmsKey={`${lang}:studio.teaserDesc`}
                    fallback={STUDIO_COPY[lang].homeTeaserDesc}
                    label="3D Studio Teaser Description"
                    multiline
                  />
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link
                    to={`/studio?model=${activeStudioModel.id}`}
                    className="lux-btn-gold inline-flex h-12 items-center gap-2.5 rounded-full bg-[#090A0D] px-7 text-sm font-semibold text-[#E8CC7D] transition-colors duration-300 hover:bg-[#1B1E26]"
                  >
                    <Box className="h-4 w-4" aria-hidden="true" />
                    <span>{STUDIO_COPY[lang].homeTeaserCta}</span>
                    <DirArrow className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. Interactive OMR Budget & Quote Estimator */}
      <QuoteEstimator />

      {/* 7. Frequently Asked Questions */}
      <section className="relative border-t border-white/10 bg-[#121418] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-editorial text-3xl font-medium text-[#F5F2EB]">
                {lang === "ar"
                  ? "الأسئلة الشائعة"
                  : lang === "fa"
                    ? "پرسش‌های متداول"
                    : "Frequently Asked Questions"}
              </h2>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Simple Project Timeline (1 to 4) */}
      <section className="relative border-t border-white/10 bg-[#121418] py-14 sm:py-16">
        <div className="pointer-events-none absolute inset-0 bg-dot-grid-subtle opacity-35" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <ScrollReveal>
            <div className="text-center">
              <div className="mx-auto h-px w-12 bg-[#D4AF37]" aria-hidden="true" />
              <h2 className="font-editorial mt-4 text-3xl font-medium text-[#F5F2EB] sm:text-4xl">
                {lang === "ar"
                  ? "الجدول الزمني للمشروع"
                  : lang === "fa"
                    ? "زمان‌بندی پروژه"
                    : "Project Timeline"}
              </h2>
            </div>
          </ScrollReveal>

          <div className="relative mt-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-6 hidden h-px bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent lg:block"
            />
            <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  number: "1",
                  title: {
                    en: "Initial Consultation",
                    ar: "الاستشارة الأولية",
                    fa: "مشاوره اولیه",
                  },
                },
                {
                  number: "2",
                  title: {
                    en: "Conceptual Design",
                    ar: "التصميم المفاهيمي",
                    fa: "طراحی مفهومی",
                  },
                },
                {
                  number: "3",
                  title: {
                    en: "Cost Estimation",
                    ar: "تقدير التكلفة",
                    fa: "برآورد هزینه",
                  },
                },
                {
                  number: "4",
                  title: {
                    en: "Project Execution",
                    ar: "تنفيذ المشروع",
                    fa: "اجرای پروژه",
                  },
                },
              ].map((step, idx) => (
                <ScrollReveal key={step.number} delay={idx * 60}>
                  <li className="relative flex flex-col items-center text-center">
                    <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#090A0D] font-editorial text-xl font-medium tabular-nums text-[#E8CC7D]">
                      {step.number}
                    </span>
                    <h3 className="font-editorial mt-4 text-lg font-medium text-[#F5F2EB] sm:text-xl">
                      {step.title[lang]}
                    </h3>
                  </li>
                </ScrollReveal>
              ))}
            </ol>
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/contact"
              className="lux-btn-gold inline-flex h-12 items-center gap-2.5 rounded-full bg-[#D4AF37] px-7 text-sm font-semibold text-[#090A0D] hover:bg-[#E8CC7D]"
            >
              <span>
                {lang === "ar"
                  ? "اطلب استشارة"
                  : lang === "fa"
                    ? "درخواست مشاوره"
                    : "Request a Consultation"}
              </span>
              <DirArrow className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Interactive Hotspots Showcase — "Inside Our Craftsmanship" */}
      <section className="relative border-t border-white/10 bg-[#090A0D] py-16 text-[#F5F2EB] sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-dot-grid-subtle opacity-45" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold text-[#E8CC7D] ltr:uppercase ltr:tracking-[0.22em]">
                {lang === "ar"
                  ? "داخل حِرفيتنا"
                  : lang === "fa"
                    ? "درون کیفیت ساخت ما"
                    : "Inside Our Craftsmanship"}
              </p>
              <h2
                className="font-editorial mt-2.5 text-3xl font-medium text-[#F5F2EB] sm:text-5xl"
                style={{ textWrap: "balance" }}
              >
                {activeHotspotScene.label[lang]}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F5F2EB]/72 sm:text-base">
                {activeHotspotScene.subtitle[lang]}
              </p>
            </div>

            <div className="flex shrink-0 items-center rounded-full border border-white/15 bg-[#121418] p-1">
              {HOTSPOT_SHOWCASE_SCENES.map((scene) => {
                const selected = scene.id === activeHotspotScene.id;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => setHotspotSceneId(scene.id)}
                    className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                      selected
                        ? "bg-[#D4AF37] text-[#090A0D]"
                        : "text-[#F5F2EB]/75 hover:text-[#E8CC7D]"
                    }`}
                  >
                    {scene.label[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative mt-8 border border-white/10 p-1.5 sm:p-2">
            <CrosshairCorners />
            <InteractiveHotspotImage
              src={activeHotspotScene.image}
              alt={activeHotspotScene.label[lang]}
              hotspots={activeHotspotScene.hotspots}
              className="aspect-[16/10] w-full sm:aspect-[16/9]"
            />
          </div>
        </div>
      </section>

      {/* 12. Consultation CTA Banner + Company Profile PDF */}
      <section className="relative overflow-hidden border-t border-white/10 bg-[#121418] py-16 sm:py-20">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgba(212,175,55,0.18), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <ScrollReveal>
            <h2
              className="font-editorial mx-auto max-w-3xl text-3xl font-medium text-[#F5F2EB] sm:text-5xl"
              style={{ textWrap: "balance" }}
            >
              <EditableText
                cmsKey={`${lang}:ctaBanner.heading`}
                fallback={t.ctaBanner.heading}
                label="CTA Heading"
              />
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#F5F2EB]/75 sm:text-base">
              <EditableText
                cmsKey={`${lang}:ctaBanner.description`}
                fallback={t.ctaBanner.description}
                label="CTA Description"
                multiline
              />
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="lux-btn-gold inline-flex h-12 items-center gap-2.5 rounded-full bg-[#D4AF37] px-7 text-sm font-semibold text-[#090A0D] hover:bg-[#E8CC7D]"
              >
                <WhatsAppLogo className="h-4 w-4" />
                <EditableText
                  cmsKey={`${lang}:ctaBanner.whatsappCta`}
                  fallback={t.ctaBanner.whatsappCta}
                  label="CTA WhatsApp Button"
                />
              </a>
              <Link
                to="/contact"
                className="lux-btn-outline inline-flex h-12 items-center gap-2.5 rounded-full border border-white/25 px-7 text-sm font-medium text-[#F5F2EB] hover:border-[#E8CC7D] hover:text-[#E8CC7D]"
              >
                <EditableText
                  cmsKey={`${lang}:ctaBanner.contactCta`}
                  fallback={t.ctaBanner.contactCta}
                  label="CTA Contact Button"
                />
                <DirArrow className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
