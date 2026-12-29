import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { resolveImageUrl } from "../config";
import { PROJECTS, getProjectsByLang } from "../data/projects";
import { MUSCAT_DISTRICT_PINS, type MuscatDistrictPin } from "../data/showroomExtras";
import { useCms } from "../lib/cms";
import { useI18n } from "../lib/i18n";
import { Link } from "../lib/router";
import type { Project, ProjectCategoryKey } from "../types";

interface MuscatProjectMapProps {
  /** Optional callback used on ProjectsPage to filter the live portfolio grid */
  onSelectLocation?: (localizedLocation: string) => void;
  /** Visual surface theme matching surrounding band */
  variant?: "dark" | "obsidian";
}

interface DistrictSummary {
  pin: MuscatDistrictPin;
  projects: Project[];
  localizedLocation: string;
}

const MAP_SERVICE_LABELS: Record<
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

function ProjectRealThumb({ project }: { project: Project }) {
  const { getImage } = useCms();
  const imgRef = useRef<HTMLImageElement | null>(null);
  const rawSrc = getImage(`project-cover:${project.id}`, project.coverImage);
  const resolved = resolveImageUrl(rawSrc);
  const [hidden, setHidden] = useState(!resolved);

  useEffect(() => {
    setHidden(!resolved);
    if (resolved && imgRef.current?.complete && imgRef.current.naturalWidth === 0) {
      setHidden(true);
    }
  }, [resolved]);

  if (!resolved || hidden) {
    return null;
  }

  return (
    <div className="h-14 w-16 shrink-0 overflow-hidden bg-[#0B0D10]">
      <img
        ref={imgRef}
        src={resolved}
        alt={project.title}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setHidden(true)}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  );
}

export function MuscatProjectMap({
  onSelectLocation,
  variant = "dark",
}: MuscatProjectMapProps) {
  const { lang, isRTL } = useI18n();
  const DirArrow = isRTL ? ArrowLeft : ArrowRight;

  // Build exact zero-mismatch mapping from English location -> translated twin projects
  const districts: DistrictSummary[] = useMemo(() => {
    const enProjects = PROJECTS.filter((p) => p.lang === "en");
    const langProjects = getProjectsByLang(lang);
    const byGroup = new Map<string, Project>();
    langProjects.forEach((p) => byGroup.set(p.translationGroup, p));

    return MUSCAT_DISTRICT_PINS.map((pin) => {
      const matched = enProjects
        .filter((p) => p.location === pin.enLocationMatch)
        .map((p) => byGroup.get(p.translationGroup))
        .filter((p): p is Project => Boolean(p));

      return {
        pin,
        projects: matched,
        localizedLocation: matched[0]?.location ?? pin.shortLabel[lang],
      };
    }).filter((d) => d.projects.length > 0);
  }, [lang]);

  // Default active pin = Bawshar Heights (highest concentration: 4 projects!)
  const [selectedId, setSelectedId] = useState<string>("bawshar-heights");
  const activeDistrict = useMemo(
    () => districts.find((d) => d.pin.id === selectedId) ?? districts[0],
    [districts, selectedId]
  );

  const bgClass = variant === "obsidian" ? "bg-[#0B0D10]" : "bg-[#14171D]";

  const copy = {
    heading:
      lang === "ar"
        ? "أعمالنا المنفّذة في أبرز أحياء مسقط"
        : lang === "fa"
          ? "پروژه‌های اجراشده در ۱۲ محله شاخص مسقط"
          : "Completed Work Across 12 Muscat Neighborhoods",
    subtitle:
      lang === "ar"
        ? "اختر منطقة لمشاهدة مشاريعنا فيها."
        : lang === "fa"
          ? "یک منطقه را انتخاب کنید تا پروژه‌های ما در آن را ببینید."
          : "Select an area to see our projects there.",
    seaLabel:
      lang === "ar" ? "بحر عُمان" : lang === "fa" ? "دریای عمان" : "SEA OF OMAN",
    mountainLabel:
      lang === "ar"
        ? "جبال الحجر"
        : lang === "fa"
          ? "رشته‌کوه حجر"
          : "AL HAJAR FOOTHILLS",
    highwayLabel:
      lang === "ar"
        ? "شارع السلطان قابوس"
        : lang === "fa"
          ? "بزرگراه سلطان قابوس"
          : "Sultan Qaboos Hwy",
    projectWord: (n: number) =>
      lang === "ar"
        ? n === 1
          ? "مشروع منفّذ"
          : "مشاريع منفّذة"
        : lang === "fa"
          ? `${n} پروژه اجراشده`
          : `${n} ${n === 1 ? "project" : "projects"}`,
    viewInArea:
      lang === "ar"
        ? "تصفية جميع مشاريع المنطقة"
        : lang === "fa"
          ? "فیلتر پروژه‌های این محله"
          : "Filter portfolio by area",
    selectHint:
      lang === "ar" ? "اختر المنطقة:" : lang === "fa" ? "انتخاب محله:" : "Select area:",
  };

  return (
    <section className={`relative border-t border-white/10 ${bgClass} py-16 text-[#F8F6F2] sm:py-20`}>
      <div className="pointer-events-none absolute inset-0 bg-dot-grid-subtle opacity-40" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-editorial text-3xl font-medium text-[#F8F6F2] sm:text-4xl">
            {copy.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#D8D4CB]">
            {copy.subtitle}
          </p>
        </div>

        {/* Area Buttons (Shown prominently on mobile above the list, and neatly below the map on desktop) */}
        <div className="mt-7 flex flex-wrap items-center gap-2 md:hidden">
          <span className="me-1 w-full text-sm text-[#D8D4CB]">{copy.selectHint}</span>
          {districts.map(({ pin, projects }) => {
            const active = activeDistrict?.pin.id === pin.id;
            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => setSelectedId(pin.id)}
                className={`inline-flex items-center gap-1.5 border px-3.5 py-2 text-sm transition-colors duration-200 ${
                  active
                    ? "border-[#E4C77C] bg-[#C8A24A] font-semibold text-[#0B0D10]"
                    : "border-white/15 bg-[#0B0D10]/80 text-[#E5E2DB] hover:border-[#C8A24A]/60 hover:text-[#E4C77C]"
                }`}
              >
                <span>{pin.shortLabel[lang]}</span>
                <span
                  className={`tabular-nums text-sm ${
                    active ? "text-[#0B0D10]/80" : "text-[#E4C77C]"
                  }`}
                >
                  ({projects.length})
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Split: Stylized Dark Muscat Map (tablet/desktop only) + Live Neighborhood Projects Panel */}
        <div className="mt-6 grid gap-6 md:mt-10 md:grid-cols-12 md:items-stretch">
          {/* Dark Architectural Cartographic SVG Map (Hidden on mobile) */}
          <div className="relative hidden overflow-hidden border border-white/12 bg-[#090C11] md:col-span-7 md:block lg:col-span-8">
            <svg
              viewBox="0 0 1000 540"
              className="block h-full min-h-[340px] w-full"
              role="img"
              aria-label={copy.heading}
            >
              <defs>
                {/* Sea of Oman soft dark navy gradient */}
                <linearGradient id="omanSeaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0E1B2E" />
                  <stop offset="65%" stopColor="#0C1421" />
                  <stop offset="100%" stopColor="#090C11" />
                </linearGradient>
                {/* Warm subtle champagne glow under active pin */}
                <radialGradient id="activePinHalo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#E4C77C" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#E4C77C" stopOpacity="0" />
                </radialGradient>
                {/* Faint cartographic dot pattern */}
                <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="rgba(255,255,255,0.035)"
                    strokeWidth="0.7"
                  />
                </pattern>
              </defs>

              {/* Base Land Canvas */}
              <rect width="1000" height="540" fill="#0B0E14" />
              <rect width="1000" height="540" fill="url(#mapGrid)" />

              {/* Sea of Oman Shoreline Polygon */}
              <path
                d="M0,0 L1000,0 L1000,260 C955,252 925,295 885,298 C840,300 818,225 765,195 C725,175 685,180 638,196 C585,212 528,170 462,165 C395,158 310,162 232,148 C158,136 80,140 0,130 Z"
                fill="url(#omanSeaGrad)"
              />
              {/* Crisp Coastal Bathymetry Lines */}
              <path
                d="M0,130 C80,140 158,136 232,148 C310,162 395,158 462,165 C528,170 585,212 638,196 C685,180 725,175 765,195 C818,225 840,300 885,298 C925,295 955,252 1000,260"
                fill="none"
                stroke="#C8A24A"
                strokeOpacity="0.32"
                strokeWidth="1.4"
              />
              <path
                d="M0,104 C88,112 162,108 242,120 C318,132 396,128 468,136 C538,142 590,180 644,166 C696,152 738,150 784,174 C832,198 854,264 895,264 C932,262 964,225 1000,232"
                fill="none"
                stroke="rgba(200,162,74,0.12)"
                strokeWidth="0.9"
                strokeDasharray="4 6"
              />

              {/* Subtle Topographic Contours — Al Hajar Foothills */}
              <path
                d="M0,455 C140,420 260,468 410,435 C565,402 680,458 820,425 C900,408 960,420 1000,408"
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="1"
              />
              <path
                d="M0,492 C160,462 300,502 455,470 C610,438 725,485 880,454 C938,442 972,448 1000,440"
                fill="none"
                stroke="rgba(255,255,255,0.045)"
                strokeWidth="1"
              />
              <path
                d="M120,390 C235,365 360,392 490,362 C615,332 720,375 845,350"
                fill="none"
                stroke="rgba(255,255,255,0.04)"
                strokeWidth="0.9"
                strokeDasharray="3 5"
              />

              {/* Sultan Qaboos Highway Spine */}
              <path
                d="M25,212 Q185,222 330,224 T640,228 T825,260 T985,338"
                fill="none"
                stroke="#C8A24A"
                strokeOpacity="0.28"
                strokeWidth="1.8"
                strokeDasharray="8 6"
              />
              {/* Secondary Arterial Spur Links */}
              <path
                d="M205,222 Q188,282 248,342"
                fill="none"
                stroke="rgba(255,255,255,0.09)"
                strokeWidth="1"
              />
              <path
                d="M495,225 Q475,305 452,382"
                fill="none"
                stroke="rgba(255,255,255,0.09)"
                strokeWidth="1"
              />
              <path
                d="M452,382 L348,412"
                fill="none"
                stroke="rgba(255,255,255,0.09)"
                strokeWidth="1"
              />
              <path
                d="M576,248 L548,326"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="1"
              />

              {/* Minimal Geographic Labels (>= 14px rendered) */}
              <text
                x="500"
                y="72"
                textAnchor="middle"
                fill="#E4C77C"
                fillOpacity="0.52"
                fontSize="16"
                letterSpacing="4"
                style={{ fontFamily: "inherit" }}
              >
                {copy.seaLabel}
              </text>
              <text
                x="695"
                y="495"
                textAnchor="middle"
                fill="#F8F6F2"
                fillOpacity="0.4"
                fontSize="15"
                letterSpacing="3"
                style={{ fontFamily: "inherit" }}
              >
                {copy.mountainLabel}
              </text>
              <text
                x="660"
                y="210"
                textAnchor="middle"
                fill="#E4C77C"
                fillOpacity="0.58"
                fontSize="14.5"
                style={{ fontFamily: "inherit" }}
              >
                {copy.highwayLabel}
              </text>

              {/* Minimal Compass Rose (Top-End) */}
              <g transform="translate(932, 62)" opacity="0.7">
                <circle r="20" fill="none" stroke="#C8A24A" strokeWidth="0.9" />
                <line x1="0" y1="-16" x2="0" y2="16" stroke="#C8A24A" strokeWidth="0.9" />
                <line x1="-16" y1="0" x2="16" y2="0" stroke="#C8A24A" strokeWidth="0.9" />
                <polygon points="0,-16 -3,-4 3,-4" fill="#E4C77C" />
                <text
                  x="0"
                  y="-26"
                  textAnchor="middle"
                  fill="#E4C77C"
                  fontSize="14"
                  fontWeight="600"
                >
                  N
                </text>
              </g>

              {/* Interactive Neighborhood Gold Pins */}
              {districts.map(({ pin, projects }) => {
                const isSelected = activeDistrict?.pin.id === pin.id;
                const count = projects.length;
                const baseR = count >= 4 ? 14 : count >= 2 ? 12 : 10.5;

                // Label placement offsets
                let lx = pin.x;
                let ly = pin.y - baseR - 12;
                let anchor: "middle" | "start" | "end" = "middle";
                if (pin.labelAnchor === "bottom") {
                  ly = pin.y + baseR + 18;
                } else if (pin.labelAnchor === "left") {
                  lx = pin.x - baseR - 10;
                  ly = pin.y + 5;
                  anchor = "end";
                } else if (pin.labelAnchor === "right") {
                  lx = pin.x + baseR + 10;
                  ly = pin.y + 5;
                  anchor = "start";
                }

                return (
                  <g
                    key={pin.id}
                    className="cursor-pointer outline-none"
                    role="button"
                    tabIndex={0}
                    aria-label={`${pin.shortLabel[lang]} (${count})`}
                    onClick={() => setSelectedId(pin.id)}
                    onMouseEnter={() => setSelectedId(pin.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(pin.id);
                      }
                    }}
                  >
                    {/* Soft glow halo for active pin */}
                    {isSelected && (
                      <circle cx={pin.x} cy={pin.y} r={baseR * 2.5} fill="url(#activePinHalo)" />
                    )}

                    {/* Outer crisp gold ring */}
                    <circle
                      cx={pin.x}
                      cy={pin.y}
                      r={isSelected ? baseR + 4.5 : baseR + 2}
                      fill="none"
                      stroke={isSelected ? "#FFF3D1" : "#C8A24A"}
                      strokeOpacity={isSelected ? 0.95 : 0.45}
                      strokeWidth={isSelected ? 1.6 : 1}
                    />

                    {/* Main Gold Pin Body */}
                    <circle
                      cx={pin.x}
                      cy={pin.y}
                      r={baseR}
                      fill={isSelected ? "#E4C77C" : "#C8A24A"}
                      stroke="#0B0D10"
                      strokeWidth="1.5"
                    />

                    {/* Project Count Inside Pin */}
                    <text
                      x={pin.x}
                      y={pin.y + 5}
                      textAnchor="middle"
                      fill="#0B0D10"
                      fontSize="14"
                      fontWeight="700"
                    >
                      {count}
                    </text>

                    {/* District Name Label (>= 14px) */}
                    <text
                      x={lx}
                      y={ly}
                      textAnchor={anchor}
                      fill={isSelected ? "#FFF3D1" : "#F8F6F2"}
                      fillOpacity={isSelected ? 1 : 0.85}
                      fontSize={isSelected ? "16.5" : "14.5"}
                      fontWeight={isSelected ? "600" : "500"}
                      style={{
                        fontFamily: "inherit",
                        paintOrder: "stroke",
                        stroke: "#090C11",
                        strokeWidth: 4,
                        strokeLinejoin: "round",
                      }}
                    >
                      {pin.shortLabel[lang]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Live Selected Neighborhood Drawer */}
          <aside className="flex flex-col justify-between border border-white/12 bg-[#0B0D10] p-6 md:col-span-5 lg:col-span-4">
            {activeDistrict && (
              <div>
                <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E4C77C]">
                      <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{copy.projectWord(activeDistrict.projects.length)}</span>
                    </p>
                    <h3 className="font-editorial mt-1.5 text-2xl font-medium text-[#F8F6F2]">
                      {activeDistrict.pin.shortLabel[lang]}
                    </h3>
                  </div>
                </div>

                {/* Real Projects List in This District — no scrollbar, full service name only, hide missing/logo thumbnails */}
                <div className="mt-4 space-y-3">
                  {activeDistrict.projects.map((project) => {
                    const serviceName =
                      MAP_SERVICE_LABELS[project.categoryKey]?.[lang] ?? project.category;
                    return (
                      <Link
                        key={project.id}
                        to={`/projects/${project.slug}`}
                        className="group flex items-center gap-3 border border-white/10 bg-[#14171D] p-3 transition-colors duration-200 hover:border-[#C8A24A]/65 hover:bg-[#191E26]"
                      >
                        <ProjectRealThumb project={project} />
                        <div className="min-w-0 flex-1">
                          <p className="text-base font-medium leading-snug text-[#F8F6F2] group-hover:text-[#E4C77C]">
                            {serviceName}
                          </p>
                        </div>
                        <DirArrow
                          className="h-4 w-4 shrink-0 text-[#C9C5BC] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#E4C77C] rtl:group-hover:-translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quick Neighborhood Filter Trigger */}
            {activeDistrict && (
              <div className="mt-5 border-t border-white/10 pt-4">
                {onSelectLocation ? (
                  <button
                    type="button"
                    onClick={() => onSelectLocation(activeDistrict.localizedLocation)}
                    className="lux-btn-gold inline-flex h-11 w-full items-center justify-center gap-2 bg-[#C8A24A] px-4 text-sm font-semibold text-[#0B0D10] hover:bg-[#E4C77C]"
                  >
                    <span>{copy.viewInArea}</span>
                    <DirArrow className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <Link
                    to={`/projects?q=${encodeURIComponent(activeDistrict.localizedLocation)}`}
                    className="lux-btn-gold inline-flex h-11 w-full items-center justify-center gap-2 bg-[#C8A24A] px-4 text-sm font-semibold text-[#0B0D10] hover:bg-[#E4C77C]"
                  >
                    <span>{copy.viewInArea}</span>
                    <DirArrow className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            )}
          </aside>
        </div>

        {/* Quick Neighborhood Pills (Tablet & Desktop below map) */}
        <div className="mt-5 hidden flex-wrap items-center gap-2 md:flex">
          <span className="me-1 text-sm text-[#D8D4CB]">{copy.selectHint}</span>
          {districts.map(({ pin, projects }) => {
            const active = activeDistrict?.pin.id === pin.id;
            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => setSelectedId(pin.id)}
                className={`inline-flex items-center gap-1.5 border px-3.5 py-1.5 text-sm transition-colors duration-200 ${
                  active
                    ? "border-[#E4C77C] bg-[#C8A24A] font-semibold text-[#0B0D10]"
                    : "border-white/15 bg-[#0B0D10]/80 text-[#E5E2DB] hover:border-[#C8A24A]/60 hover:text-[#E4C77C]"
                }`}
              >
                <span>{pin.shortLabel[lang]}</span>
                <span
                  className={`tabular-nums text-sm ${
                    active ? "text-[#0B0D10]/80" : "text-[#E4C77C]"
                  }`}
                >
                  ({projects.length})
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
