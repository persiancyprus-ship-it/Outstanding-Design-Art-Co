import { ImagePlus, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { resolveImageUrl } from "../config";
import { useCms } from "../lib/cms";
import { EditableText } from "./EditableText";

interface SketchRevealCardProps {
  image: string;
  number: string;
  phase: string;
  title: string;
  description: string;
  hintLabel: string;
  touchHintLabel?: string;
  resetLabel: string;
  stepIndex?: number;
}

/**
 * Generates an authentic ink-on-ivory architectural line sketch directly from the
 * room photograph (local same-origin asset) using a fast Sobel edge-detection pass,
 * accented with drafting lines and a signature geometric sun disc.
 */
function renderArchitecturalSketch(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  img: HTMLImageElement,
  stepIndex: number
) {
  // 1. Warm architectural drafting paper backdrop
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "#F4F0E7";
  ctx.fillRect(0, 0, width, height);

  // Subtle paper dot/line drafting grid
  ctx.strokeStyle = "rgba(18, 20, 24, 0.055)";
  ctx.lineWidth = 1;
  const grid = 22;
  ctx.beginPath();
  for (let x = grid; x < width; x += grid) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
  }
  for (let y = grid; y < height; y += grid) {
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
  }
  ctx.stroke();

  // 2. Signature geometric drafting disc (subtle architectural poster accent)
  const discPositions = [
    { x: 0.72, y: 0.34, r: 0.23 },
    { x: 0.3, y: 0.38, r: 0.2 },
    { x: 0.68, y: 0.62, r: 0.21 },
    { x: 0.34, y: 0.3, r: 0.24 },
  ];
  const pos = discPositions[stepIndex % discPositions.length];
  ctx.fillStyle = "#D1461A";
  ctx.beginPath();
  ctx.arc(width * pos.x, height * pos.y, Math.min(width, height) * pos.r, 0, Math.PI * 2);
  ctx.fill();

  // 3. Edge-detected ink line drawing of the real interior photo
  const edgeW = Math.min(260, Math.max(140, Math.round(width * 0.75)));
  const edgeH = Math.max(120, Math.round((edgeW * height) / width));
  const off = document.createElement("canvas");
  off.width = edgeW;
  off.height = edgeH;
  const offCtx = off.getContext("2d", { willReadFrequently: true });

  if (offCtx && img.naturalWidth > 0 && img.naturalHeight > 0) {
    // Cover-crop photo into offscreen canvas
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const dstRatio = edgeW / edgeH;
    let sx = 0;
    let sy = 0;
    let sw = img.naturalWidth;
    let sh = img.naturalHeight;
    if (imgRatio > dstRatio) {
      sw = img.naturalHeight * dstRatio;
      sx = (img.naturalWidth - sw) / 2;
    } else {
      sh = img.naturalWidth / dstRatio;
      sy = (img.naturalHeight - sh) / 2;
    }

    offCtx.drawImage(img, sx, sy, sw, sh, 0, 0, edgeW, edgeH);
    try {
      const src = offCtx.getImageData(0, 0, edgeW, edgeH);
      const out = offCtx.createImageData(edgeW, edgeH);
      const data = src.data;
      const outData = out.data;

      // Precompute luminance
      const lum = new Float32Array(edgeW * edgeH);
      for (let i = 0; i < edgeW * edgeH; i++) {
        lum[i] =
          0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2];
      }

      // Fast Sobel edge detector -> crisp black architectural ink on transparent canvas
      for (let y = 1; y < edgeH - 1; y++) {
        for (let x = 1; x < edgeW - 1; x++) {
          const idx = y * edgeW + x;
          const gx =
            -lum[idx - edgeW - 1] +
            lum[idx - edgeW + 1] -
            2 * lum[idx - 1] +
            2 * lum[idx + 1] -
            lum[idx + edgeW - 1] +
            lum[idx + edgeW + 1];
          const gy =
            -lum[idx - edgeW - 1] -
            2 * lum[idx - edgeW] -
            lum[idx - edgeW + 1] +
            lum[idx + edgeW - 1] +
            2 * lum[idx + edgeW] +
            lum[idx + edgeW + 1];

          const mag = Math.sqrt(gx * gx + gy * gy);
          const ink = mag > 26 ? Math.min(255, (mag - 22) * 3.1) : 0;
          const p = idx * 4;
          outData[p] = 16;
          outData[p + 1] = 18;
          outData[p + 2] = 22;
          outData[p + 3] = Math.round(ink * 0.92);
        }
      }
      offCtx.putImageData(out, 0, 0);
      ctx.drawImage(off, 0, 0, width, height);
    } catch {
      // Fallback: subtle monochrome silhouette if canvas read is restricted
      ctx.save();
      ctx.globalAlpha = 0.25;
      ctx.filter = "grayscale(1) contrast(1.8) brightness(1.15)";
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, width, height);
      ctx.restore();
    }
  }

  // 4. Crisp architectural elevation wireframe lines overlaid on the disc & corners
  ctx.strokeStyle = "rgba(18, 20, 24, 0.72)";
  ctx.lineWidth = 1;
  const cx = width * pos.x;
  const cy = height * pos.y;
  ctx.strokeRect(cx - width * 0.12, cy - height * 0.22, width * 0.22, height * 0.44);
  ctx.beginPath();
  ctx.moveTo(cx - width * 0.16, cy - height * 0.26);
  ctx.lineTo(cx + width * 0.06, cy - height * 0.16);
  ctx.lineTo(cx + width * 0.06, cy + height * 0.28);
  ctx.stroke();

  // Drafting border tick marks
  ctx.strokeStyle = "rgba(18, 20, 24, 0.35)";
  ctx.beginPath();
  ctx.moveTo(10, 18);
  ctx.lineTo(10, 10);
  ctx.lineTo(18, 10);
  ctx.moveTo(width - 18, 10);
  ctx.lineTo(width - 10, 10);
  ctx.lineTo(width - 10, 18);
  ctx.moveTo(10, height - 18);
  ctx.lineTo(10, height - 10);
  ctx.lineTo(18, height - 10);
  ctx.moveTo(width - 18, height - 10);
  ctx.lineTo(width - 10, height - 10);
  ctx.lineTo(width - 10, height - 18);
  ctx.stroke();
}

/** Pre-erases an organic ragged ink horizon at the top so the effect is unmistakable on load */
function stampInitialHorizon(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  const revealBottom = height * 0.38;

  // Solid upper band
  ctx.fillStyle = "rgba(0,0,0,1)";
  ctx.fillRect(0, 0, width, revealBottom - 16);

  // Ragged organic brush seam along the horizon edge
  for (let x = 0; x <= width; x += 6) {
    const wave =
      Math.sin(x * 0.055) * 9 +
      Math.cos(x * 0.14) * 5 +
      ((x * 19) % 11) -
      5;
    const radius = 14 + ((x * 7) % 10);
    ctx.beginPath();
    ctx.arc(x, revealBottom - 6 + wave, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function SketchRevealCard({
  image,
  number,
  phase,
  title,
  description,
  hintLabel,
  touchHintLabel,
  resetLabel,
  stepIndex: explicitStepIndex,
}: SketchRevealCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 38,
    active: false,
  });
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const update = () => setIsTouchDevice(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { adminMode, getImage, openImageEditor } = useCms();
  const activeImage = getImage(`process-step:${number}`, image);
  const resolvedSrc = resolveImageUrl(activeImage);
  const stepIndex = explicitStepIndex ?? Math.max(0, (parseInt(number, 10) || 1) - 1);

  const drawSketch = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const img = imgRef.current;
    if (!canvas || !container || !img) return;

    const rect = container.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    renderArchitecturalSketch(ctx, w, h, img, stepIndex);
    stampInitialHorizon(ctx, w, h);
    setHasInteracted(false);
    lastPointRef.current = null;
  }, [stepIndex]);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      imgRef.current = img;
      drawSketch();
    };
    img.src = resolvedSrc;

    const onResize = () => drawSketch();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, [resolvedSrc, drawSketch]);

  const paintRevealAt = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    setCursor({ x, y, active: true });
    setHasInteracted(true);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const stamp = (px: number, py: number) => {
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";

      // Soft textured organic brush cluster (main circle + subtle side ink droplets)
      const grad = ctx.createRadialGradient(px, py, 8, px, py, 54);
      grad.addColorStop(0, "rgba(0,0,0,1)");
      grad.addColorStop(0.68, "rgba(0,0,0,0.94)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, 54, 0, Math.PI * 2);
      ctx.fill();

      // Organic micro-edges for a tactile inked architectural brush feel
      ctx.fillStyle = "rgba(0,0,0,0.92)";
      for (let i = 0; i < 4; i++) {
        const angle = ((px + py + i * 73) % 360) * (Math.PI / 180);
        const dist = 26 + ((i * 11) % 20);
        const r = 6 + ((i * 5) % 8);
        ctx.beginPath();
        ctx.arc(px + Math.cos(angle) * dist, py + Math.sin(angle) * dist, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const prev = lastPointRef.current;
    if (prev) {
      const dx = x - prev.x;
      const dy = y - prev.y;
      const dist = Math.hypot(dx, dy);
      const steps = Math.max(1, Math.ceil(dist / 12));
      for (let i = 1; i <= steps; i++) {
        stamp(prev.x + (dx * i) / steps, prev.y + (dy * i) / steps);
      }
    } else {
      stamp(x, y);
    }
    lastPointRef.current = { x, y };
  }, []);

  return (
    <article className="group flex h-full flex-col overflow-hidden border border-white/10 bg-[#0B0D10]/85 transition-colors duration-300 hover:border-[#C8A24A]/55">
      {/* Interactive Concept Sketch -> Finished Reality Canvas Panel */}
      <div
        ref={containerRef}
        onPointerDown={(e) => paintRevealAt(e.clientX, e.clientY)}
        onPointerEnter={(e) => paintRevealAt(e.clientX, e.clientY)}
        onPointerMove={(e) => paintRevealAt(e.clientX, e.clientY)}
        onPointerLeave={() => {
          setCursor((c) => ({ ...c, active: false }));
          lastPointRef.current = null;
        }}
        className="relative aspect-[4/3] w-full cursor-crosshair overflow-hidden bg-[#F4F0E7] touch-none select-none"
      >
        {/* Bottom full-color finished photograph */}
        <img
          src={resolvedSrc}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover"
        />

        {/* Top interactive architectural ink-sketch canvas erased by pointer movement */}
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        />

        {/* Vermilion-red architectural square cursor marker matching the reference */}
        {cursor.active && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute z-20 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 bg-[#D1461A] shadow-[0_0_0_2px_rgba(244,240,231,0.85)]"
            style={{ left: `${cursor.x}px`, top: `${cursor.y}px` }}
          />
        )}

        {/* Phase number badge in corner */}
        <span className="pointer-events-none absolute start-3 top-3 z-10 border border-black/15 bg-[#F4F0E7]/90 px-2 py-0.5 font-editorial text-sm font-semibold tabular-nums text-[#0B0D10] backdrop-blur-sm">
          {number}
        </span>

        {/* Quiet reset sketch button after brushing */}
        {hasInteracted && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              drawSketch();
            }}
            aria-label={resetLabel}
            title={resetLabel}
            className="absolute end-3 top-3 z-20 inline-flex h-7 w-7 items-center justify-center border border-black/20 bg-[#F4F0E7]/90 text-[#0B0D10] backdrop-blur-sm transition-colors hover:border-[#D1461A] hover:text-[#D1461A]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}

        {/* Subtle interaction cue when untouched */}
        {!hasInteracted && (
          <span className="pointer-events-none absolute inset-x-0 bottom-2.5 z-10 mx-auto w-fit border border-black/15 bg-[#F4F0E7]/92 px-2.5 py-1 text-[10px] font-medium tracking-wide text-[#0B0D10]/85 backdrop-blur-sm">
            {isTouchDevice && touchHintLabel ? touchHintLabel : hintLabel}
          </span>
        )}

        {adminMode && (
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onPointerEnter={(e) => e.stopPropagation()}
            onPointerMove={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              openImageEditor({
                key: `process-step:${number}`,
                currentSrc: activeImage,
                label: `${number} · ${title}`,
              });
            }}
            title="تغییر تصویر / Edit image"
            aria-label={`Edit image: ${title}`}
            className="absolute start-11 top-3 z-30 inline-flex items-center gap-1 rounded-full border border-[#E8CC7D]/85 bg-[#090A0D]/90 px-2.5 py-1 text-[10px] font-semibold text-[#E8CC7D] shadow-[0_6px_18px_rgba(0,0,0,0.6)] backdrop-blur-md transition-transform hover:scale-105 hover:bg-[#D4AF37] hover:text-[#090A0D]"
          >
            <ImagePlus className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>تصویر</span>
          </button>
        )}
      </div>

      {/* Editorial Copy */}
      <div className="flex flex-1 flex-col p-5">
        <span className="text-[11px] font-medium text-[#E4C77C]/90">
          <EditableText
            cmsKey={`process:${number}:phase`}
            fallback={phase}
            label={`Process ${number} Phase`}
          />
        </span>
        <h3 className="font-editorial mt-1.5 text-xl font-medium text-[#F8F6F2] transition-colors group-hover:text-[#E4C77C]">
          <EditableText
            cmsKey={`process:${number}:title`}
            fallback={title}
            label={`Process ${number} Title`}
          />
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#F8F6F2]/70">
          <EditableText
            cmsKey={`process:${number}:desc`}
            fallback={description}
            label={`Process ${number} Description`}
            multiline
          />
        </p>
      </div>
    </article>
  );
}
