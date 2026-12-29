import { Pencil } from "lucide-react";
import React from "react";
import { useCms } from "../lib/cms";

interface EditableTextProps {
  cmsKey: string;
  fallback: string;
  label?: string;
  multiline?: boolean;
  className?: string;
}

export function EditableText({
  cmsKey,
  fallback,
  label,
  multiline = false,
  className = "",
}: EditableTextProps) {
  const { adminMode, getText, openTextEditor } = useCms();
  const value = getText(cmsKey, fallback);

  if (!adminMode) {
    return <span className={className}>{value}</span>;
  }

  const handleEdit = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openTextEditor({
      key: cmsKey,
      currentValue: value,
      label: label ?? cmsKey,
      multiline,
    });
  };

  return (
    <span className={`group/edit relative inline-block max-w-full ${className}`}>
      <span className="decoration-[#D4AF37]/60 decoration-dashed underline-offset-4 transition-colors group-hover/edit:underline">
        {value}
      </span>
      <button
        type="button"
        onClick={handleEdit}
        title="ویرایش متن / Edit text"
        aria-label={`Edit text: ${label ?? cmsKey}`}
        className="ms-1.5 inline-flex h-5 w-5 -translate-y-0.5 items-center justify-center rounded-full border border-[#E8CC7D]/80 bg-[#090A0D]/90 align-middle text-[#E8CC7D] shadow-[0_2px_10px_rgba(0,0,0,0.45)] transition-transform hover:scale-110 hover:bg-[#D4AF37] hover:text-[#090A0D]"
      >
        <Pencil className="h-2.5 w-2.5" aria-hidden="true" />
      </button>
    </span>
  );
}
