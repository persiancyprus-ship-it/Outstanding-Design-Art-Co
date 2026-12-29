import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { BLOG_PAGE_COPY } from "../data/pages";
import { useI18n } from "../lib/i18n";
import { Link } from "../lib/router";

export function BlogPage() {
  const { lang, isRTL } = useI18n();
  const copy = BLOG_PAGE_COPY[lang];
  const DirArrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen bg-[#0B0D10] pt-36 pb-24 text-[#F8F6F2] sm:pt-40">
      {/* Header */}
      <section className="relative border-b border-white/10 pb-14">
        <div className="pointer-events-none absolute inset-0 bg-dot-grid-subtle opacity-40" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.14em] text-[#E4C77C]">{copy.kicker}</p>
          <h1 className="font-editorial mt-3 text-4xl font-medium text-[#F8F6F2] sm:text-5xl">
            {copy.heading}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F8F6F2]/75 sm:text-base">
            {copy.intro}
          </p>
        </div>
      </section>

      {/* Honest Empty Editorial State */}
      <section className="mx-auto max-w-6xl px-5 pt-14 sm:px-8">
        <div className="border border-white/10 bg-[#14171D] p-8 sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-2xl">
              <div className="flex h-11 w-11 items-center justify-center border border-[#C8A24A]/40 bg-[#0B0D10]/70 text-[#E4C77C]">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-editorial mt-5 text-2xl font-medium text-[#F8F6F2] sm:text-3xl">
                {copy.emptyHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F8F6F2]/70 sm:text-base">
                {copy.emptyDescription}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3 sm:flex-col">
              <Link
                to="/projects"
                className="lux-btn-gold inline-flex h-11 items-center justify-center gap-2 bg-[#C8A24A] px-5 text-xs font-semibold text-[#0B0D10] hover:bg-[#E4C77C] sm:text-sm"
              >
                <span>{copy.ctaPrimary}</span>
                <DirArrow className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="lux-btn-outline inline-flex h-11 items-center justify-center border border-white/20 px-5 text-xs font-medium text-[#F8F6F2] hover:border-[#C8A24A] hover:text-[#E4C77C] sm:text-sm"
              >
                {copy.ctaSecondary}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
