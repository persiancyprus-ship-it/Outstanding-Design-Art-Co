import { ArrowUpLeft, ArrowUpRight, MapPin, Pencil } from "lucide-react";
import { useCms } from "../lib/cms";
import { useI18n } from "../lib/i18n";
import { Link } from "../lib/router";
import type { Project } from "../types";
import { ArchitecturalImage } from "./ArchitecturalImage";

interface ProjectCardProps {
  project: Project;
  variant?: "dark" | "light";
}

export function ProjectCard({ project, variant = "light" }: ProjectCardProps) {
  const { t, lang, isRTL } = useI18n();
  const { adminMode, openProjectEditor } = useCms();
  const isDark = variant === "dark";
  const ArrowIcon = isRTL ? ArrowUpLeft : ArrowUpRight;

  return (
    <div className="relative h-full">
      {adminMode && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            openProjectEditor({ mode: "edit", project });
          }}
          className="absolute end-2.5 top-2.5 z-30 inline-flex items-center gap-1.5 rounded-full border border-[#E8CC7D]/90 bg-[#090A0D]/92 px-3 py-1 text-[11px] font-semibold text-[#E8CC7D] shadow-[0_8px_22px_rgba(0,0,0,0.65)] backdrop-blur-md transition-transform hover:scale-105 hover:bg-[#D4AF37] hover:text-[#090A0D]"
        >
          <Pencil className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span>{lang === "fa" ? "ویرایش پروژه" : lang === "ar" ? "تعديل" : "Edit"}</span>
        </button>
      )}

      <Link
        to={`/projects/${project.slug}`}
        className={`lux-card group flex h-full flex-col overflow-hidden border ${
          isDark
            ? "border-white/10 bg-[#121418] hover:border-[#D4AF37]/60"
            : "lux-card-light border-black/8 bg-white hover:border-[#D4AF37]/70"
        }`}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#121418]">
          <ArchitecturalImage
            src={project.coverImage}
            cmsKey={`project-cover:${project.id}`}
            alt={project.title}
            fallbackLabel={project.category}
            fallbackTitle={project.title}
            className="h-full w-full"
            imgClassName="transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[72%] translate-y-5 bg-gradient-to-t from-[#090A0D]/96 via-[#090A0D]/72 to-transparent opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100" />
          <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between px-4 py-3 text-xs text-[#F5F2EB] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#E8CC7D]" aria-hidden="true" />
              <span>{project.location}</span>
            </span>
            <span className="tabular-nums text-[#F5F2EB]/90">
              {project.gallery.length} {t.portfolio.photosUnit}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div
              className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs ${
                isDark ? "text-[#E8CC7D]/90" : "text-[#8A6D2B]"
              }`}
            >
              <span>{project.category}</span>
              <span aria-hidden="true" className={isDark ? "text-white/25" : "text-black/20"}>
                ·
              </span>
              <span className={isDark ? "text-[#F5F2EB]/55" : "text-[#090A0D]/55"}>
                {project.completedDate}
              </span>
            </div>

            <h3
              className={`font-editorial mt-2 text-xl font-semibold leading-snug transition-colors duration-300 sm:text-[1.35rem] ${
                isDark
                  ? "text-[#F5F2EB] group-hover:text-[#E8CC7D]"
                  : "text-[#090A0D] group-hover:text-[#8A6D2B]"
              }`}
            >
              {project.title}
            </h3>
          </div>

          <div
            className={`mt-5 flex items-center justify-between border-t pt-3.5 text-xs font-medium transition-colors duration-300 ${
              isDark
                ? "border-white/10 text-[#F5F2EB]/80 group-hover:border-[#D4AF37]/35 group-hover:text-[#E8CC7D]"
                : "border-black/8 text-[#090A0D]/75 group-hover:border-[#D4AF37]/45 group-hover:text-[#090A0D]"
            }`}
          >
            <span>{t.portfolio.viewProject}</span>
            <ArrowIcon
              className={`h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 ${
                isRTL ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"
              }`}
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>
    </div>
  );
}
