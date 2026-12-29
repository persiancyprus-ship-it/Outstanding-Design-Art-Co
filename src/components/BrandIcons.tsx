import { useId } from "react";
import { STUDIO_MEDIA } from "../assets";

interface IconProps {
  className?: string;
}

/** Official WhatsApp app logo mark */
export function WhatsAppLogo({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.004 2.667C8.647 2.667 2.667 8.646 2.667 16c0 2.345.613 4.634 1.778 6.652L2.667 29.333l6.854-1.797A13.27 13.27 0 0 0 16.004 29.333c7.356 0 13.329-5.978 13.329-13.333 0-7.354-5.973-13.333-13.329-13.333Zm0 24.417a11.05 11.05 0 0 1-5.637-1.544l-.404-.24-4.186 1.097 1.117-4.08-.264-.419a11.054 11.054 0 0 1-1.696-5.898c0-6.112 4.972-11.083 11.074-11.083 6.104 0 11.079 4.971 11.079 11.083 0 6.113-4.975 11.084-11.079 11.084Zm6.077-8.301c-.333-.167-1.97-.972-2.275-1.083-.305-.111-.527-.167-.75.167-.222.333-.86 1.083-1.055 1.305-.194.222-.388.25-.721.083-.333-.167-1.407-.519-2.68-1.653-.991-.883-1.66-1.975-1.854-2.308-.195-.333-.021-.513.146-.68.15-.149.333-.388.5-.582.166-.195.222-.334.333-.556.11-.222.055-.416-.028-.583-.083-.167-.75-1.806-1.027-2.473-.27-.65-.546-.562-.75-.572-.194-.01-.416-.012-.638-.012-.222 0-.583.083-.888.416-.306.334-1.166 1.14-1.166 2.779 0 1.639 1.194 3.223 1.36 3.445.167.222 2.348 3.586 5.689 5.028.795.343 1.415.548 1.899.701.798.254 1.524.218 2.098.132.64-.095 1.97-.805 2.248-1.583.277-.778.277-1.445.194-1.583-.083-.139-.305-.222-.638-.389Z"
      />
    </svg>
  );
}

/** Official Instagram app logo mark */
export function InstagramLogo({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M7.03 2.5h9.94A4.53 4.53 0 0 1 21.5 7.03v9.94a4.53 4.53 0 0 1-4.53 4.53H7.03A4.53 4.53 0 0 1 2.5 16.97V7.03A4.53 4.53 0 0 1 7.03 2.5Zm0 2A2.53 2.53 0 0 0 4.5 7.03v9.94A2.53 2.53 0 0 0 7.03 19.5h9.94a2.53 2.53 0 0 0 2.53-2.53V7.03A2.53 2.53 0 0 0 16.97 4.5H7.03ZM12 7.25a4.75 4.75 0 1 1 0 9.5 4.75 4.75 0 0 1 0-9.5Zm0 2a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0-5.5Zm5.05-3.4a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z"
      />
    </svg>
  );
}

/** Full-color Instagram gradient badge for floating button */
export function InstagramAppBadge({ className = "h-full w-full" }: IconProps) {
  const gradId = useId();
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id={gradId} cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="48" height="48" rx="11" fill={`url(#${gradId})`} />
      <rect
        x="10.5"
        y="10.5"
        width="27"
        height="27"
        rx="8"
        fill="none"
        stroke="#fff"
        strokeWidth="3.2"
      />
      <circle
        cx="24"
        cy="24"
        r="6.2"
        fill="none"
        stroke="#fff"
        strokeWidth="3.2"
      />
      <circle cx="32.1" cy="15.9" r="1.9" fill="#fff" />
    </svg>
  );
}

/** Full-color WhatsApp badge for floating button */
export function WhatsAppAppBadge({ className = "h-full w-full" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <rect width="48" height="48" rx="11" fill="#25D366" />
      <path
        fill="#fff"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M24.004 10C16.283 10 10 16.28 10 24c0 2.463.643 4.866 1.867 6.985L10 38l7.197-1.887A13.93 13.93 0 0 0 24.004 38C31.728 38 38 31.722 38 24c0-7.721-6.272-14-13.996-14Zm0 25.638a11.602 11.602 0 0 1-5.918-1.621l-.424-.252-4.396 1.152 1.173-4.284-.277-.44A11.607 11.607 0 0 1 12.38 24c0-6.418 5.221-11.637 11.628-11.637 6.409 0 11.633 5.22 11.633 11.637 0 6.419-5.224 11.638-11.633 11.638Zm6.38-8.716c-.35-.175-2.068-1.02-2.388-1.137-.32-.117-.553-.175-.788.175-.233.35-.903 1.137-1.107 1.37-.204.233-.408.263-.758.087-.35-.175-1.477-.544-2.814-1.735-1.04-.927-1.743-2.073-1.947-2.423-.204-.35-.021-.539.154-.713.157-.157.35-.408.525-.612.174-.204.233-.35.35-.583.116-.234.058-.438-.03-.613-.087-.175-.787-1.896-1.078-2.596-.284-.683-.573-.59-.787-.601-.204-.01-.438-.012-.67-.012-.234 0-.613.087-.933.437-.32.35-1.224 1.196-1.224 2.917 0 1.72 1.253 3.384 1.428 3.617.175.233 2.465 3.765 5.973 5.28.835.36 1.486.575 1.994.736.838.266 1.6.229 2.203.139.672-.1 2.068-.846 2.36-1.663.291-.817.291-1.517.204-1.662-.087-.146-.32-.233-.67-.408Z"
      />
    </svg>
  );
}

/** Crisp SVG Flag of Oman */
export function OmanFlag({ className = "h-4 w-6" }: IconProps) {
  return (
    <svg viewBox="0 0 36 24" aria-hidden="true" className={className}>
      <rect width="36" height="8" y="0" fill="#FFFFFF" />
      <rect width="36" height="8" y="8" fill="#DB161B" />
      <rect width="36" height="8" y="16" fill="#008000" />
      <rect width="10.5" height="24" x="0" y="0" fill="#DB161B" />
      {/* Khanjar & crossed swords emblem */}
      <g transform="translate(5.25, 5.2) scale(0.95)" stroke="#FFFFFF" strokeWidth="0.7" fill="none">
        <line x1="-2.4" y1="-2" x2="2.4" y2="2" strokeLinecap="round" />
        <line x1="2.4" y1="-2" x2="-2.4" y2="2" strokeLinecap="round" />
        <path d="M0 -2.6 V1.4 C0 2.1 0.8 2.4 1.5 2" strokeLinecap="round" />
        <circle cx="0" cy="-0.4" r="0.6" fill="#FFFFFF" stroke="none" />
      </g>
    </svg>
  );
}

/** Crisp SVG Flag of the United Kingdom */
export function UKFlag({ className = "h-4 w-6" }: IconProps) {
  const clipId = useId();
  return (
    <svg viewBox="0 0 36 24" aria-hidden="true" className={className}>
      <defs>
        <clipPath id={clipId}>
          <rect width="36" height="24" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="36" height="24" fill="#012169" />
        <path d="M0 0 L36 24 M36 0 L0 24" stroke="#FFFFFF" strokeWidth="5" />
        <path d="M0 0 L36 24 M36 0 L0 24" stroke="#C8102E" strokeWidth="2.4" />
        <path d="M18 0 V24 M0 12 H36" stroke="#FFFFFF" strokeWidth="7" />
        <path d="M18 0 V24 M0 12 H36" stroke="#C8102E" strokeWidth="4" />
      </g>
    </svg>
  );
}

/** Crisp SVG Flag of Iran */
export function IranFlag({ className = "h-4 w-6" }: IconProps) {
  return (
    <svg viewBox="0 0 36 24" aria-hidden="true" className={className}>
      <rect width="36" height="8" y="0" fill="#239F40" />
      <rect width="36" height="8" y="8" fill="#FFFFFF" />
      <rect width="36" height="8" y="16" fill="#DA0000" />
      {/* Subtle geometric kufic band ticks */}
      <rect width="36" height="1" y="7" fill="#FFFFFF" opacity="0.55" />
      <rect width="36" height="1" y="16" fill="#FFFFFF" opacity="0.55" />
      {/* Centered emblem */}
      <g transform="translate(18, 12)" fill="none" stroke="#DA0000" strokeWidth="0.9">
        <path d="M0 -2.4 V2.4" strokeLinecap="round" />
        <path d="M-2.2 -1.2 C-2.4 0.8 -1.3 2 0 2.2 C1.3 2 2.4 0.8 2.2 -1.2" strokeLinecap="round" />
        <path d="M-1.2 -1.8 C-1.4 0.2 -0.6 1.6 0 1.9 C0.6 1.6 1.4 0.2 1.2 -1.8" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** Framed square crop of the official ornate MID brand crest */
export function BrandCrest({
  className = "h-9 w-9",
  alt = "Outstanding Design Art crest",
}: {
  className?: string;
  alt?: string;
}) {
  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden border border-[#C8A24A]/45 bg-[#132346] shadow-[0_2px_10px_rgba(0,0,0,0.35)] ${className}`}
    >
      <img
        src={STUDIO_MEDIA.brandLogo}
        alt={alt}
        className="pointer-events-none absolute left-1/2 top-0 h-[138%] w-auto max-w-none -translate-x-1/2 select-none"
      />
    </span>
  );
}
