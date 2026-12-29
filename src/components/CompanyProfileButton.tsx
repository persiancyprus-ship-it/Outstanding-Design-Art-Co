import { FileDown, Loader2 } from "lucide-react";
import { useState } from "react";
import { downloadCompanyProfilePdf } from "../lib/companyProfilePdf";
import { useI18n } from "../lib/i18n";

interface CompanyProfileButtonProps {
  variant?: "outline" | "gold" | "link";
  className?: string;
}

export function CompanyProfileButton({
  variant = "outline",
  className = "",
}: CompanyProfileButtonProps) {
  const { lang } = useI18n();
  const [downloading, setDownloading] = useState(false);

  const label =
    lang === "ar"
      ? "تحميل ملف الشركة (PDF)"
      : lang === "fa"
        ? "دانلود کاتالوگ و پروفایل شرکت (PDF)"
        : "Download Company Profile (PDF)";

  const busyLabel =
    lang === "ar"
      ? "جاري تجهيز ملف PDF..."
      : lang === "fa"
        ? "در حال آماده‌سازی PDF..."
        : "Preparing PDF...";

  const handleClick = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadCompanyProfilePdf(lang);
    } catch (err) {
      console.error("Failed to generate company profile PDF:", err);
    } finally {
      setDownloading(false);
    }
  };

  if (variant === "link") {
    return (
      <button
        type="button"
        onClick={() => void handleClick()}
        disabled={downloading}
        className={`inline-flex items-center gap-2 text-xs font-medium text-[#E4C77C] transition-opacity hover:opacity-85 disabled:opacity-60 ${className}`}
      >
        {downloading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" aria-hidden="true" />
        ) : (
          <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        )}
        <span>{downloading ? busyLabel : label}</span>
      </button>
    );
  }

  const baseStyle =
    variant === "gold"
      ? "lux-btn-gold inline-flex h-12 items-center justify-center gap-2.5 bg-[#C8A24A] px-7 text-sm font-semibold text-[#0B0D10] hover:bg-[#E4C77C]"
      : "lux-btn-outline inline-flex h-12 items-center justify-center gap-2.5 border border-[#C8A24A]/55 bg-[#0B0D10]/45 px-6 text-sm font-medium text-[#E4C77C] backdrop-blur-sm hover:border-[#E4C77C] hover:bg-[#C8A24A]/10";

  return (
    <button
      type="button"
      onClick={() => void handleClick()}
      disabled={downloading}
      className={`${baseStyle} disabled:opacity-60 ${className}`}
    >
      {downloading ? (
        <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
      ) : (
        <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      <span>{downloading ? busyLabel : label}</span>
    </button>
  );
}
