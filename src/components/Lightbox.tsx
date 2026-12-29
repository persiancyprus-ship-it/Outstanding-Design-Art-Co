import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "../lib/i18n";
import { ArchitecturalImage } from "./ArchitecturalImage";

interface LightboxProps {
  images: string[];
  activeIndex: number;
  title: string;
  categoryLabel?: string;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function Lightbox({
  images,
  activeIndex,
  title,
  categoryLabel,
  onClose,
  onSelectIndex,
}: LightboxProps) {
  const { t, isRTL } = useI18n();
  const [zoomed, setZoomed] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const handlePrev = useCallback(() => {
    setZoomed(false);
    onSelectIndex((activeIndex - 1 + images.length) % images.length);
  }, [activeIndex, images.length, onSelectIndex]);

  const handleNext = useCallback(() => {
    setZoomed(false);
    onSelectIndex((activeIndex + 1) % images.length);
  }, [activeIndex, images.length, onSelectIndex]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "ArrowLeft") {
        isRTL ? handleNext() : handlePrev();
        return;
      }
      if (e.key === "ArrowRight") {
        isRTL ? handlePrev() : handleNext();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [handleNext, handlePrev, isRTL, onClose]);

  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-50 flex flex-col bg-[#0B0D10]/96 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-8 sm:py-4">
        <div className="min-w-0">
          <p className="truncate font-editorial text-lg font-medium text-[#F8F6F2]">{title}</p>
          <p className="tabular-nums text-xs text-[#F8F6F2]/60">
            {activeIndex + 1} / {images.length}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#F8F6F2] transition-colors hover:border-[#C8A24A] hover:text-[#E4C77C]"
            aria-label={zoomed ? t.lightbox.zoomOut : t.lightbox.zoomIn}
          >
            {zoomed ? (
              <ZoomOut className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ZoomIn className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#F8F6F2] transition-colors hover:border-[#C8A24A] hover:text-[#E4C77C]"
            aria-label={t.lightbox.close}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Viewer */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-10">
        {images.length > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label={t.lightbox.previous}
            className="absolute start-3 z-20 inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-[#0B0D10]/70 text-[#F8F6F2] backdrop-blur-sm transition-colors hover:border-[#C8A24A] hover:text-[#E4C77C] sm:start-6"
          >
            {isRTL ? (
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            ) : (
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        )}

        <div
          onClick={() => setZoomed((z) => !z)}
          className={`relative h-full max-h-[72vh] w-full max-w-5xl cursor-zoom-in transition-transform duration-300 ${
            zoomed ? "scale-125 cursor-zoom-out" : "scale-100"
          }`}
        >
          <ArchitecturalImage
            src={images[activeIndex]}
            alt={`${title} — ${activeIndex + 1}`}
            fallbackLabel={categoryLabel}
            fallbackTitle={title}
            className="h-full w-full"
            imgClassName="object-contain bg-[#0B0D10]"
            loading="eager"
          />
        </div>

        {images.length > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label={t.lightbox.next}
            className="absolute end-3 z-20 inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-[#0B0D10]/70 text-[#F8F6F2] backdrop-blur-sm transition-colors hover:border-[#C8A24A] hover:text-[#E4C77C] sm:end-6"
          >
            {isRTL ? (
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {/* Thumbnail Strip */}
      {images.length > 1 && (
        <div className="flex items-center justify-center gap-2 overflow-x-auto border-t border-white/10 px-4 py-3">
          {images.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => {
                setZoomed(false);
                onSelectIndex(idx);
              }}
              className={`h-14 w-20 shrink-0 overflow-hidden border transition-all ${
                idx === activeIndex
                  ? "border-[#E4C77C] opacity-100"
                  : "border-white/15 opacity-55 hover:opacity-90"
              }`}
              aria-label={`${title} thumbnail ${idx + 1}`}
            >
              <ArchitecturalImage src={img} alt="" compactFallback className="h-full w-full" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
