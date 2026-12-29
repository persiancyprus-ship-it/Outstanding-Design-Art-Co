import { ImagePlus } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { resolveImageUrl } from "../config";
import { useCms } from "../lib/cms";
import { BrandCrest } from "./BrandIcons";

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  cmsKey?: string;
  fallbackLabel?: string;
  fallbackTitle?: string;
  compactFallback?: boolean;
  className?: string;
  imgClassName?: string;
  loading?: "eager" | "lazy";
  hideAdminButton?: boolean;
}

export function ArchitecturalImage({
  src,
  alt,
  cmsKey,
  fallbackLabel,
  fallbackTitle,
  compactFallback = false,
  className = "",
  imgClassName = "",
  loading = "lazy",
  hideAdminButton = false,
}: ArchitecturalImageProps) {
  const { adminMode, getImage, openImageEditor } = useCms();
  const effectiveKey = cmsKey ?? src;
  const activeSrc = getImage(effectiveKey, src);

  const imgRef = useRef<HTMLImageElement | null>(null);
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const resolved = resolveImageUrl(activeSrc);

  useEffect(() => {
    setHasError(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [resolved]);

  const handleEditImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openImageEditor({
      key: effectiveKey,
      currentSrc: activeSrc,
      label: alt,
    });
  };

  const adminButton =
    adminMode && !hideAdminButton ? (
      <button
        type="button"
        onClick={handleEditImage}
        title="تغییر تصویر / Edit image"
        aria-label={`Edit image: ${alt}`}
        className="absolute start-2.5 top-2.5 z-30 inline-flex items-center gap-1 rounded-full border border-[#E8CC7D]/85 bg-[#090A0D]/90 px-2.5 py-1 text-[10px] font-semibold text-[#E8CC7D] shadow-[0_6px_18px_rgba(0,0,0,0.6)] backdrop-blur-md transition-transform hover:scale-105 hover:bg-[#D4AF37] hover:text-[#090A0D]"
      >
        <ImagePlus className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>تصویر</span>
      </button>
    ) : null;

  if (!resolved || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#121418] bg-dot-grid text-center select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        {adminButton}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#181B21]/85 via-[#090A0D]/92 to-[#121418]" />
        <div
          className={`pointer-events-none absolute border border-[#D4AF37]/25 ${
            compactFallback ? "inset-1.5" : "inset-3 sm:inset-4"
          }`}
        />

        {compactFallback ? (
          <BrandCrest className="relative z-10 h-9 w-9" alt="Outstanding Design Art" />
        ) : (
          <div className="relative z-10 flex max-w-[82%] flex-col items-center gap-2.5 px-4">
            <BrandCrest className="h-14 w-14 sm:h-16 sm:w-16" alt="Outstanding Design Art" />
            {fallbackLabel && (
              <span className="text-[11px] font-medium tracking-[0.14em] text-[#E8CC7D]/90">
                {fallbackLabel}
              </span>
            )}
            {fallbackTitle && (
              <span className="font-editorial line-clamp-2 text-base font-medium leading-snug text-[#F5F2EB]/85 sm:text-lg">
                {fallbackTitle}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#121418] ${className}`}>
      {adminButton}
      <img
        ref={imgRef}
        src={resolved}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-all duration-700 ease-out ${
          loaded ? "opacity-100" : "opacity-0"
        } ${imgClassName}`}
      />
    </div>
  );
}
