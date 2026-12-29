import { X } from "lucide-react";
import { useEffect, useState } from "react";
import type { ImageHotspot } from "../data/showroomExtras";
import { useI18n } from "../lib/i18n";
import { ArchitecturalImage } from "./ArchitecturalImage";

interface InteractiveHotspotImageProps {
  src: string;
  alt: string;
  hotspots: ImageHotspot[];
  fallbackLabel?: string;
  fallbackTitle?: string;
  className?: string;
  loading?: "eager" | "lazy";
  /** Optional click handler on the background image itself (e.g., to open Lightbox) */
  onBackgroundClick?: () => void;
  showHint?: boolean;
}

export function InteractiveHotspotImage({
  src,
  alt,
  hotspots,
  fallbackLabel,
  fallbackTitle,
  className = "aspect-[16/10] w-full",
  loading = "lazy",
  onBackgroundClick,
  showHint = true,
}: InteractiveHotspotImageProps) {
  const { lang } = useI18n();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  useEffect(() => {
    setActiveId(null);
    setPinnedId(null);
  }, [src]);

  const currentId = activeId ?? pinnedId;

  return (
    <div
      className={`relative overflow-hidden border border-white/10 bg-[#14171D] select-none ${className}`}
      onMouseLeave={() => setActiveId(null)}
    >
      {/* Underlying Photo */}
      <div
        className={`h-full w-full ${onBackgroundClick ? "cursor-pointer" : ""}`}
        onClick={() => {
          if (pinnedId) {
            setPinnedId(null);
            return;
          }
          onBackgroundClick?.();
        }}
      >
        <ArchitecturalImage
          src={src}
          alt={alt}
          fallbackLabel={fallbackLabel}
          fallbackTitle={fallbackTitle}
          className="h-full w-full"
          loading={loading}
        />
      </div>

      {/* Subtle architectural vignette so gold hotspot pins pop crisply */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D10]/45 via-transparent to-[#0B0D10]/15" />

      {/* Subtle hint badge in top-start corner */}
      {showHint && !currentId && (
        <div className="pointer-events-none absolute start-3 top-3 z-10 border border-[#E4C77C]/35 bg-[#0B0D10]/78 px-3 py-1 text-[11px] font-medium text-[#E4C77C] backdrop-blur-md">
          {lang === "ar"
            ? "مرّر أو انقر على النقاط الذهبية للتفاصيل"
            : lang === "fa"
              ? "روی نقاط طلایی بروید یا کلیک کنید"
              : "Hover or tap gold points for details"}
        </div>
      )}

      {/* Interactive Glowing Gold Hotspots */}
      {hotspots.map((spot, idx) => {
        const isOpen = currentId === spot.id;
        // Smart edge-aware horizontal and vertical placement so glass card never clips
        const alignRight = spot.x > 58;
        const placeAbove = spot.y > 54;

        return (
          <div
            key={spot.id}
            style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
            onMouseEnter={() => setActiveId(spot.id)}
          >
            {/* Glowing Gold Pin Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setPinnedId((prev) => (prev === spot.id ? null : spot.id));
                setActiveId(spot.id);
              }}
              onFocus={() => setActiveId(spot.id)}
              onBlur={() => {
                if (pinnedId !== spot.id) setActiveId(null);
              }}
              aria-label={spot.title[lang]}
              aria-expanded={isOpen}
              className={`group relative flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#E8CC7D]/70 sm:h-9 sm:w-9 ${
                isOpen
                  ? "scale-110 border-[#FFF3D1] bg-[#E8CC7D] text-[#090A0D] shadow-[0_0_24px_rgba(232,204,125,0.85)]"
                  : "border-[#E8CC7D] bg-[#090A0D]/75 text-[#E8CC7D] shadow-[0_0_16px_rgba(212,175,55,0.55)] hover:scale-110 hover:bg-[#E8CC7D] hover:text-[#090A0D]"
              }`}
            >
              {/* Soft outer luminous halo ring */}
              <span
                className={`pointer-events-none absolute -inset-1.5 rounded-full border border-[#E8CC7D]/55 transition-all duration-500 ${
                  isOpen ? "scale-115 opacity-95" : "scale-100 opacity-55 group-hover:scale-115 group-hover:opacity-90"
                }`}
                aria-hidden="true"
              />
              <span className="relative z-10 text-[11px] font-bold tabular-nums">
                {idx + 1}
              </span>
            </button>

            {/* Frosted Glass Tooltip Box */}
            {isOpen && (
              <div
                onClick={(e) => e.stopPropagation()}
                className={`absolute z-30 w-64 border border-[#E8CC7D]/45 bg-[#090A0D]/90 p-4 text-start text-[#F5F2EB] shadow-[0_22px_54px_rgba(0,0,0,0.72)] backdrop-blur-xl transition-all duration-200 sm:w-72 ${
                  alignRight ? "end-0" : "start-0"
                } ${placeAbove ? "bottom-full mb-3.5" : "top-full mt-3.5"}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] font-semibold text-[#E4C77C] ltr:uppercase ltr:tracking-[0.16em]">
                    {spot.specTag[lang]}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPinnedId(null);
                      setActiveId(null);
                    }}
                    aria-label={lang === "ar" ? "إغلاق" : lang === "fa" ? "بستن" : "Close"}
                    className="text-[#F8F6F2]/55 transition-colors hover:text-[#E4C77C]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <h4 className="font-editorial mt-1.5 text-lg font-medium leading-snug text-[#F8F6F2]">
                  {spot.title[lang]}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F8F6F2]/80">
                  {spot.description[lang]}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
