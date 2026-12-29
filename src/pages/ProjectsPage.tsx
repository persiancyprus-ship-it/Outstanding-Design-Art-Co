import { Plus, Search, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { EditableText } from "../components/EditableText";
import { InteractiveHotspotImage } from "../components/InteractiveHotspotImage";
import { MuscatProjectMap } from "../components/MuscatProjectMap";
import { ProjectCard } from "../components/ProjectCard";
import { ScrollReveal } from "../components/ScrollReveal";
import { getNeighborhoods, getProjectsByLang } from "../data/projects";
import { HOTSPOT_SHOWCASE_SCENES } from "../data/showroomExtras";
import { CATEGORY_LIST } from "../data/translations";
import { useCms } from "../lib/cms";
import { useI18n } from "../lib/i18n";
import { useRouter } from "../lib/router";
import type { ProjectCategoryKey } from "../types";

export function ProjectsPage() {
  const { t, lang } = useI18n();
  const { adminMode, applyProjectOverrides, openProjectEditor } = useCms();
  const { search, navigate } = useRouter();

  const urlParams = useMemo(() => {
    const params = new URLSearchParams(search);
    const rawCat = params.get("category");
    const validCat: ProjectCategoryKey | "all" =
      rawCat && CATEGORY_LIST.some((c) => c.key === rawCat)
        ? (rawCat as ProjectCategoryKey)
        : "all";
    const rawQuery = params.get("q") ?? "";
    return { category: validCat, query: rawQuery };
  }, [search]);

  const [activeCategory, setActiveCategory] = useState<ProjectCategoryKey | "all">(
    urlParams.category
  );
  const [query, setQuery] = useState(urlParams.query);
  const [spotlightId, setSpotlightId] = useState<string>(HOTSPOT_SHOWCASE_SCENES[0].id);

  const activeSpotlight = useMemo(
    () =>
      HOTSPOT_SHOWCASE_SCENES.find((s) => s.id === spotlightId) ?? HOTSPOT_SHOWCASE_SCENES[0],
    [spotlightId]
  );

  useEffect(() => {
    setActiveCategory(urlParams.category);
    setQuery(urlParams.query);
  }, [urlParams.category, urlParams.query]);

  const syncUrlParams = useCallback(
    (nextCat: ProjectCategoryKey | "all", nextQuery: string) => {
      const params = new URLSearchParams();
      if (nextCat !== "all") params.set("category", nextCat);
      const trimmed = nextQuery.trim();
      if (trimmed) params.set("q", trimmed);
      const qs = params.toString();
      navigate(qs ? `/projects?${qs}` : "/projects", { replace: true, preserveScroll: true });
    },
    [navigate]
  );

  const allProjects = useMemo(
    () => applyProjectOverrides(getProjectsByLang(lang), lang),
    [applyProjectOverrides, lang]
  );
  const categoryCounts = useMemo(() => {
    const counts = {} as Record<ProjectCategoryKey, number>;
    for (const cat of CATEGORY_LIST) counts[cat.key] = 0;
    for (const p of allProjects) {
      counts[p.categoryKey] = (counts[p.categoryKey] ?? 0) + 1;
    }
    return counts;
  }, [allProjects]);
  const neighborhoods = useMemo(() => {
    const base = getNeighborhoods(lang);
    const set = new Set<string>(base);
    for (const p of allProjects) {
      if (p.location?.trim()) set.add(p.location.trim());
    }
    return Array.from(set);
  }, [allProjects, lang]);

  const filteredProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return allProjects.filter((project) => {
      const matchesCategory =
        activeCategory === "all" || project.categoryKey === activeCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        project.title.toLowerCase().includes(normalized) ||
        project.location.toLowerCase().includes(normalized) ||
        project.category.toLowerCase().includes(normalized)
      );
    });
  }, [allProjects, activeCategory, query]);

  const handleSelectCategory = (key: ProjectCategoryKey | "all") => {
    setActiveCategory(key);
    syncUrlParams(key, query);
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    syncUrlParams(activeCategory, value);
  };

  return (
    <div className="min-h-screen bg-[#0B0D10] pt-36 pb-20 sm:pt-40">
      {/* Page Header */}
      <section className="relative border-b border-white/10 pb-12">
        <div className="pointer-events-none absolute inset-0 bg-dot-grid-subtle opacity-40" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.14em] text-[#E4C77C]">
            <EditableText
              cmsKey={`${lang}:portfolio.kicker`}
              fallback={t.portfolio.kicker}
              label="Portfolio Kicker"
            />
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
            <h1 className="font-editorial text-4xl font-medium text-[#F8F6F2] sm:text-5xl">
              <EditableText
                cmsKey={`${lang}:portfolio.heading`}
                fallback={t.portfolio.heading}
                label="Portfolio Heading"
              />
            </h1>
            {adminMode && (
              <button
                type="button"
                onClick={() => openProjectEditor({ mode: "create" })}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[#E8CC7D]/85 bg-[#D4AF37] px-5 text-xs font-semibold text-[#090A0D] shadow-[0_8px_22px_rgba(212,175,55,0.28)] transition-transform hover:scale-[1.02] hover:bg-[#E8CC7D]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === "ar"
                    ? "إضافة مشروع جديد"
                    : lang === "fa"
                      ? "افزودن پروژه جدید"
                      : "Add New Project"}
                </span>
              </button>
            )}
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F8F6F2]/75 sm:text-base">
            <EditableText
              cmsKey={`${lang}:portfolio.description`}
              fallback={t.portfolio.description}
              label="Portfolio Description"
              multiline
            />
          </p>

          {/* Search & Count Toolbar */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full max-w-md">
              <Search
                className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#E4C77C]/80"
                aria-hidden="true"
              />
              <input
                type="search"
                list="muscat-neighborhoods"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder={t.portfolio.searchPlaceholder}
                className="h-11 w-full border border-white/15 bg-[#14171D] ps-10 pe-9 text-sm text-[#F8F6F2] placeholder:text-[#F8F6F2]/40 transition-colors focus:border-[#C8A24A] focus:outline-none"
              />
              <datalist id="muscat-neighborhoods">
                {neighborhoods.map((area) => (
                  <option key={area} value={area} />
                ))}
              </datalist>
              {query && (
                <button
                  type="button"
                  onClick={() => handleQueryChange("")}
                  aria-label="Clear search"
                  className="absolute end-3 top-1/2 -translate-y-1/2 text-[#F8F6F2]/50 hover:text-[#E4C77C]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <p className="tabular-nums text-xs text-[#F8F6F2]/65">
              {t.portfolio.showingPrefix}{" "}
              <span className="font-semibold text-[#E4C77C]">{filteredProjects.length}</span>{" "}
              {t.portfolio.showingSuffix}
            </p>
          </div>

          {/* Interactive Category Filter Controls */}
          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleSelectCategory("all")}
              className={`h-9 whitespace-nowrap rounded-full border px-4 text-xs font-medium transition-colors ${
                activeCategory === "all"
                  ? "border-[#D4AF37] bg-[#D4AF37] text-[#090A0D]"
                  : "border-white/15 bg-[#121418] text-[#F5F2EB]/80 hover:border-[#D4AF37]/60 hover:text-[#E8CC7D]"
              }`}
            >
              {t.portfolio.allFilter} ({allProjects.length})
            </button>

            {CATEGORY_LIST.map((cat) => {
              const active = activeCategory === cat.key;
              const liveCount = categoryCounts[cat.key];
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => handleSelectCategory(cat.key)}
                  className={`h-9 whitespace-nowrap rounded-full border px-4 text-xs font-medium transition-colors ${
                    active
                      ? "border-[#D4AF37] bg-[#D4AF37] text-[#090A0D]"
                      : "border-white/15 bg-[#121418] text-[#F5F2EB]/80 hover:border-[#D4AF37]/60 hover:text-[#E8CC7D]"
                  }`}
                >
                  {lang === "ar" ? cat.ar : lang === "fa" ? cat.fa : cat.en} ({liveCount})
                </button>
              );
            })}
          </div>

          {/* Interactive Muscat Neighborhood Filter Row */}
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
            <span className="me-1 text-[11px] font-medium text-[#E8CC7D]/85">
              {lang === "ar"
                ? "مناطق مسقط:"
                : lang === "fa"
                  ? "مناطق مسقط:"
                  : "Muscat Areas:"}
            </span>
            {neighborhoods.map((area) => {
              const selected = query.trim().toLowerCase() === area.toLowerCase();
              return (
                <button
                  key={area}
                  type="button"
                  onClick={() => handleQueryChange(selected ? "" : area)}
                  aria-pressed={selected}
                  className={`h-8 whitespace-nowrap rounded-full border px-3 text-[11px] font-medium transition-colors ${
                    selected
                      ? "border-[#E8CC7D] bg-[#D4AF37]/20 text-[#E8CC7D]"
                      : "border-white/10 bg-[#090A0D]/70 text-[#F5F2EB]/65 hover:border-[#D4AF37]/45 hover:text-[#F5F2EB]"
                  }`}
                >
                  {area}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8">
        {filteredProjects.length === 0 ? (
          <div className="border border-white/10 bg-[#14171D] px-6 py-20 text-center">
            <h2 className="font-editorial text-2xl font-medium text-[#F8F6F2]">
              {t.portfolio.emptyHeading}
            </h2>
            <p className="mt-2 text-sm text-[#F8F6F2]/65">{t.portfolio.emptyDescription}</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("all");
                syncUrlParams("all", "");
              }}
              className="mt-6 h-10 bg-[#C8A24A] px-6 text-xs font-semibold text-[#0B0D10] transition-colors hover:bg-[#E4C77C]"
            >
              {t.portfolio.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <ScrollReveal key={project.id} delay={(idx % 6) * 40}>
                <ProjectCard project={project} variant="dark" />
              </ScrollReveal>
            ))}
          </div>
        )}
      </section>

      {/* Interactive Muscat Project Map (directly below the project list; filters live portfolio grid on click) */}
      <MuscatProjectMap
        variant="dark"
        onSelectLocation={(localizedArea) => {
          setActiveCategory("all");
          setQuery(localizedArea);
          syncUrlParams("all", localizedArea);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />

      {/* Interactive Image Hotspots Spotlight (Dressing Room & Kitchen Details) */}
      <section className="border-t border-white/10 bg-[#0B0D10] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#E4C77C]">
                {lang === "ar"
                  ? "تفاصيل الجودة المخفية"
                  : lang === "fa"
                    ? "جزئیات پنهان و کیفیت ساخت"
                    : "Anatomy of Our Craft"}
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-medium text-[#F8F6F2] sm:text-4xl">
                {activeSpotlight.label[lang]}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F8F6F2]/70 sm:text-base">
                {activeSpotlight.subtitle[lang]}
              </p>
            </div>

            <div className="flex shrink-0 items-center border border-white/15 bg-[#14171D] p-1">
              {HOTSPOT_SHOWCASE_SCENES.map((scene) => {
                const selected = scene.id === activeSpotlight.id;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => setSpotlightId(scene.id)}
                    className={`whitespace-nowrap px-4 py-2 text-xs font-medium transition-colors duration-200 ${
                      selected
                        ? "bg-[#C8A24A] text-[#0B0D10]"
                        : "text-[#F8F6F2]/75 hover:text-[#E4C77C]"
                    }`}
                  >
                    {scene.label[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8">
            <InteractiveHotspotImage
              src={activeSpotlight.image}
              alt={activeSpotlight.label[lang]}
              hotspots={activeSpotlight.hotspots}
              className="aspect-[16/10] w-full sm:aspect-[16/9]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
