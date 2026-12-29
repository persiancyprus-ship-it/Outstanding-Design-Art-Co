import { ImagePlus, MoveHorizontal } from "lucide-react";
import React, { useCallback, useRef, useState } from "react";
import { STUDIO_MEDIA } from "../assets";
import { useCms } from "../lib/cms";
import { useI18n } from "../lib/i18n";
import type { Language } from "../types";
import { ArchitecturalImage } from "./ArchitecturalImage";
import { EditableText } from "./EditableText";

interface ComparisonScene {
  id: string;
  label: Record<Language, string>;
  location: Record<Language, string>;
  conceptImage: string;
  realityImage: string;
}

const SCENES: ComparisonScene[] = [
  {
    id: "kitchen",
    label: {
      en: "Modern Kitchen",
      ar: "المطبخ الحديث",
      fa: "آشپزخانه مدرن",
    },
    location: {
      en: "Al Seeb · Turnkey Execution",
      ar: "السيب · تنفيذ متكامل",
      fa: "السیب · اجرای کلید در دست",
    },
    conceptImage: STUDIO_MEDIA.kitchenConceptSketch,
    realityImage: STUDIO_MEDIA.kitchenLuxury,
  },
  {
    id: "dressing",
    label: {
      en: "Walk-In Dressing Room",
      ar: "غرفة الملابس",
      fa: "اتاق لباس (دریسینگ روم)",
    },
    location: {
      en: "Al Azaiba · Bespoke Joinery",
      ar: "العذيبة · أعمال خشبية مخصصة",
      fa: "العذیبه · اجرای سفارشی",
    },
    conceptImage: STUDIO_MEDIA.dressingConceptSketch,
    realityImage: STUDIO_MEDIA.dressingSuite,
  },
];

const COPY: Record<
  Language,
  {
    kicker: string;
    heading: string;
    headingItalic: string;
    description: string;
    conceptTag: string;
    realityTag: string;
    dragHint: string;
  }
> = {
  en: {
    kicker: "Design vs. Reality",
    heading: "From 3D Concept to",
    headingItalic: "Built Precision",
    description:
      "Drag the brushed-gold divider across the frame to compare our approved architectural concept drawing against the completed interior delivered in Muscat.",
    conceptTag: "3D Concept Drawing",
    realityTag: "Finished Execution",
    dragHint: "Drag handle left or right to compare",
  },
  ar: {
    kicker: "التصميم مقابل الواقع",
    heading: "من المخطط ثلاثي الأبعاد إلى",
    headingItalic: "الواقع المنفّذ",
    description:
      "اسحب المقبض الذهبي يميناً ويساراً لمقارنة الرسم المعماري ثلاثي الأبعاد المعتمد مع النتيجة النهائية المنفّذة في مسقط.",
    conceptTag: "المخطط ثلاثي الأبعاد",
    realityTag: "التنفيذ النهائي",
    dragHint: "اسحب المقبض للمقارنة",
  },
  fa: {
    kicker: "طراحی در برابر واقعیت",
    heading: "از طرح سه‌بعدی تا",
    headingItalic: "اجرای دقیق",
    description:
      "دستگیره طلایی را به چپ و راست بکشید تا ترسیم سه‌بعدی تأییدشده را با نتیجه نهایی اجراشده در مسقط مقایسه کنید.",
    conceptTag: "طرح اولیه سه‌بعدی",
    realityTag: "اجرای نهایی",
    dragHint: "برای مقایسه دستگیره را بکشید",
  },
};

export function BeforeAfterSlider() {
  const { lang } = useI18n();
  const { adminMode, getImage, openImageEditor } = useCms();
  const c = COPY[lang];
  const [sceneId, setSceneId] = useState<string>(SCENES[0].id);
  const [percent, setPercent] = useState<number>(48);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeScene = SCENES.find((s) => s.id === sceneId) ?? SCENES[0];

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setPercent(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPercent((p) => Math.max(4, p - 4));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPercent((p) => Math.min(96, p + 4));
    }
  };

  return (
    <section className="relative border-t border-black/10 bg-[#F5F2EB] py-16 text-[#090A0D] sm:py-20">
      <div className="pointer-events-none absolute inset-0 bg-light-grid opacity-60" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header + Scene Switcher */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold text-[#9A7A2E] ltr:uppercase ltr:tracking-[0.22em]">
              <EditableText
                cmsKey={`${lang}:beforeAfter.kicker`}
                fallback={c.kicker}
                label="Before/After Kicker"
              />
            </p>
            <h2
              className="font-editorial mt-2.5 text-3xl font-medium text-[#090A0D] sm:text-5xl"
              style={{ textWrap: "balance" }}
            >
              <EditableText
                cmsKey={`${lang}:beforeAfter.heading`}
                fallback={c.heading}
                label="Before/After Heading"
              />{" "}
              <span className={lang === "en" ? "italic font-normal text-[#8E6F20]" : "text-[#8E6F20]"}>
                <EditableText
                  cmsKey={`${lang}:beforeAfter.headingItalic`}
                  fallback={c.headingItalic}
                  label="Before/After Heading Accent"
                />
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#090A0D]/70 sm:text-base">
              <EditableText
                cmsKey={`${lang}:beforeAfter.description`}
                fallback={c.description}
                label="Before/After Description"
                multiline
              />
            </p>
          </div>

          <div
            className="flex shrink-0 items-center rounded-full border border-black/12 bg-white/80 p-1 backdrop-blur-sm"
            role="tablist"
            aria-label={c.kicker}
          >
            {SCENES.map((scene) => {
              const selected = scene.id === activeScene.id;
              return (
                <button
                  key={scene.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setSceneId(scene.id);
                    setPercent(48);
                  }}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:px-5 ${
                    selected
                      ? "bg-[#090A0D] text-[#E8CC7D]"
                      : "text-[#090A0D]/65 hover:text-[#090A0D]"
                  }`}
                >
                  {scene.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparison Viewport — physical LTR so drag direction always tracks pointer accurately */}
        <div className="relative mt-10 border border-black/15 bg-[#090A0D] p-1.5 shadow-[0_28px_72px_-26px_rgba(9,10,13,0.42)] sm:p-2">
          {/* Architectural crosshairs at 4 corners */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 -left-2.5 font-mono text-xs text-[#9A7A2E]/70"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 -right-2.5 font-mono text-xs text-[#9A7A2E]/70"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 -left-2.5 font-mono text-xs text-[#9A7A2E]/70"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 -right-2.5 font-mono text-xs text-[#9A7A2E]/70"
          >
            +
          </span>

          <div
            ref={containerRef}
            dir="ltr"
            role="slider"
            tabIndex={0}
            aria-label={c.dragHint}
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(percent)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className={`relative aspect-[16/10] w-full overflow-hidden select-none touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] sm:aspect-[16/9] ${
              dragging ? "cursor-grabbing" : "cursor-ew-resize"
            }`}
          >
            {/* Base Layer: Finished Reality Execution (Full Frame) */}
            <ArchitecturalImage
              src={activeScene.realityImage}
              cmsKey={`compare-reality:${activeScene.id}`}
              alt={`${activeScene.label[lang]} — ${c.realityTag}`}
              className="absolute inset-0 h-full w-full"
              imgClassName="pointer-events-none"
              loading="eager"
              hideAdminButton
            />

            {/* Top Clipped Layer: 3D Concept Drawing */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
            >
              <ArchitecturalImage
                src={activeScene.conceptImage}
                cmsKey={`compare-concept:${activeScene.id}`}
                alt={`${activeScene.label[lang]} — ${c.conceptTag}`}
                className="h-full w-full"
                imgClassName="pointer-events-none"
                loading="eager"
                hideAdminButton
              />
              {/* Subtle drafting paper tone overlay */}
              <div className="absolute inset-0 bg-[#F5F2EB]/8 mix-blend-multiply" />
            </div>

            {/* Quiet Corner Labels */}
            <div className="pointer-events-none absolute left-4 top-4 z-10 border border-black/15 bg-[#F5F2EB]/92 px-3 py-1 text-[11px] font-semibold text-[#090A0D] backdrop-blur-md">
              {c.conceptTag}
            </div>
            <div className="pointer-events-none absolute right-4 top-4 z-10 border border-[#D4AF37]/45 bg-[#090A0D]/82 px-3 py-1 text-[11px] font-semibold text-[#E8CC7D] backdrop-blur-md">
              {c.realityTag}
            </div>

            {/* Brushed-Gold Vertical Handle */}
            <div
              style={{ left: `${percent}%` }}
              className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
            >
              <div className="h-full w-[2px] bg-gradient-to-b from-[#E8CC7D]/50 via-[#D4AF37] to-[#E8CC7D]/50 shadow-[0_0_16px_rgba(212,175,55,0.75)]" />
              <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFF2CE] bg-[#D4AF37] text-[#090A0D] shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-transform duration-150">
                <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        {/* Footer metadata line */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#090A0D]/60">
          <span>{activeScene.location[lang]}</span>
          {adminMode ? (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  openImageEditor({
                    key: `compare-concept:${activeScene.id}`,
                    currentSrc: getImage(
                      `compare-concept:${activeScene.id}`,
                      activeScene.conceptImage
                    ),
                    label: `${activeScene.label[lang]} — ${c.conceptTag}`,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-[#9A7A2E]/60 bg-[#090A0D] px-3 py-1 text-[11px] font-semibold text-[#E8CC7D] hover:bg-[#D4AF37] hover:text-[#090A0D]"
              >
                <ImagePlus className="h-3 w-3" aria-hidden="true" />
                <span>{c.conceptTag}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  openImageEditor({
                    key: `compare-reality:${activeScene.id}`,
                    currentSrc: getImage(
                      `compare-reality:${activeScene.id}`,
                      activeScene.realityImage
                    ),
                    label: `${activeScene.label[lang]} — ${c.realityTag}`,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-[#9A7A2E]/60 bg-[#090A0D] px-3 py-1 text-[11px] font-semibold text-[#E8CC7D] hover:bg-[#D4AF37] hover:text-[#090A0D]"
              >
                <ImagePlus className="h-3 w-3" aria-hidden="true" />
                <span>{c.realityTag}</span>
              </button>
            </div>
          ) : (
            <span>{c.dragHint}</span>
          )}
        </div>
      </div>
    </section>
  );
}
