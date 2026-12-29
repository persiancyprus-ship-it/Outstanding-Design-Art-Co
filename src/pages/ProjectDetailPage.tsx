import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Expand, Pencil } from "lucide-react";
import { useEffect, useState } from "react";
import { ArchitecturalImage } from "../components/ArchitecturalImage";
import { WhatsAppLogo } from "../components/BrandIcons";
import { InteractiveHotspotImage } from "../components/InteractiveHotspotImage";
import { Lightbox } from "../components/Lightbox";
import { ProjectCard } from "../components/ProjectCard";
import { buildWhatsAppUrl } from "../config";
import { getProjectBySlug, getProjectsByLang } from "../data/projects";
import { CATEGORY_HOTSPOTS } from "../data/showroomExtras";
import { useCms } from "../lib/cms";
import { useI18n } from "../lib/i18n";
import { Link } from "../lib/router";

interface ProjectDetailPageProps {
  slug: string;
}

type SafeVideoSource =
  | { kind: "iframe"; src: string }
  | { kind: "video"; src: string }
  | null;

function parseSafeVideoSource(raw?: string): SafeVideoSource {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
    if (host === "youtu.be") {
      const id = parsed.pathname.slice(1).split("/")[0];
      if (id && /^[\w-]{6,20}$/.test(id)) {
        return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${id}` };
      }
    }
    if (host === "youtube.com" || host === "m.youtube.com") {
      const v = parsed.searchParams.get("v");
      if (v && /^[\w-]{6,20}$/.test(v)) {
        return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${v}` };
      }
      const embedMatch = parsed.pathname.match(/^\/(?:embed|shorts)\/([\w-]{6,20})/);
      if (embedMatch) {
        return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${embedMatch[1]}` };
      }
    }
    if (host === "vimeo.com") {
      const match = parsed.pathname.match(/^\/(\d+)/);
      if (match) {
        return { kind: "iframe", src: `https://player.vimeo.com/video/${match[1]}` };
      }
    }
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(parsed.pathname)) {
      return { kind: "video", src: parsed.toString() };
    }
    return null;
  } catch {
    return null;
  }
}

export function ProjectDetailPage({ slug }: ProjectDetailPageProps) {
  const { t, lang, isRTL } = useI18n();
  const { adminMode, data, resolveProject, applyProjectOverrides, openProjectEditor } = useCms();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const rawProject =
    getProjectBySlug(slug) ?? data.customProjects.find((p) => p.slug === slug) ?? undefined;
  const project =
    rawProject && !data.deletedProjectIds.includes(rawProject.id)
      ? resolveProject(rawProject)
      : undefined;

  useEffect(() => {
    setSelectedIndex(0);
    setLightboxOpen(false);
  }, [slug]);

  const BackIcon = isRTL ? ArrowRight : ArrowLeft;
  const CrumbChevron = isRTL ? ChevronLeft : ChevronRight;

  if (!project) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#0B0D10] px-5 pt-36 text-center">
        <h1 className="font-editorial text-4xl font-medium text-[#F8F6F2]">
          {t.detail.notFoundHeading}
        </h1>
        <p className="mt-3 max-w-md text-sm text-[#F8F6F2]/70">{t.detail.notFoundDesc}</p>
        <Link
          to="/projects"
          className="mt-8 inline-flex h-11 items-center gap-2 bg-[#C8A24A] px-6 text-sm font-semibold text-[#0B0D10] hover:bg-[#E4C77C]"
        >
          <BackIcon className="h-4 w-4" aria-hidden="true" />
          <span>{t.detail.backToProjects}</span>
        </Link>
      </div>
    );
  }

  const sameLangProjects = applyProjectOverrides(getProjectsByLang(lang), lang);
  const sameCategory = sameLangProjects.filter(
    (p) => p.categoryKey === project.categoryKey && p.translationGroup !== project.translationGroup
  );
  const relatedProjects =
    sameCategory.length >= 3
      ? sameCategory.slice(0, 3)
      : [
          ...sameCategory,
          ...sameLangProjects.filter(
            (p) =>
              p.translationGroup !== project.translationGroup &&
              !sameCategory.some((sc) => sc.id === p.id)
          ),
        ].slice(0, 3);

  const waHref = buildWhatsAppUrl(
    t.detail.whatsappSimilarMessage(project.title, project.location)
  );

  const activeImage = project.gallery[selectedIndex] ?? project.coverImage;
  const videoSource = parseSafeVideoSource(project.videoEmbed);
  const categoryHotspots =
    selectedIndex === 0 ? CATEGORY_HOTSPOTS[project.categoryKey] : undefined;

  return (
    <div className="min-h-screen bg-[#0B0D10] pt-36 pb-20 sm:pt-40">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-[#F8F6F2]/60"
        >
          <Link to="/" className="hover:text-[#E4C77C] transition-colors">
            {t.detail.breadcrumbHome}
          </Link>
          <CrumbChevron className="h-3.5 w-3.5 text-white/30" aria-hidden="true" />
          <Link to="/projects" className="hover:text-[#E4C77C] transition-colors">
            {t.detail.breadcrumbProjects}
          </Link>
          <CrumbChevron className="h-3.5 w-3.5 text-white/30" aria-hidden="true" />
          <Link
            to={`/projects?category=${project.categoryKey}`}
            className="text-[#E4C77C] hover:underline"
          >
            {project.category}
          </Link>
        </nav>

        {/* Title Header */}
        <div className="mt-6 border-b border-white/10 pb-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <h1 className="font-editorial text-3xl font-medium text-[#F8F6F2] sm:text-5xl">
              {project.title}
            </h1>
            {adminMode && (
              <button
                type="button"
                onClick={() => openProjectEditor({ mode: "edit", project })}
                className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-[#E8CC7D]/85 bg-[#D4AF37] px-5 text-xs font-semibold text-[#090A0D] shadow-[0_6px_18px_rgba(212,175,55,0.28)] transition-transform hover:scale-[1.02] hover:bg-[#E8CC7D]"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {lang === "ar"
                    ? "تعديل المشروع"
                    : lang === "fa"
                      ? "ویرایش پروژه"
                      : "Edit Project"}
                </span>
              </button>
            )}
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#F8F6F2]/75 sm:text-base">
            {project.summary}
          </p>
        </div>

        {/* Main Gallery + Specs Sidebar */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Gallery Column */}
          <div className="lg:col-span-8 space-y-4">
            {categoryHotspots && categoryHotspots.length > 0 ? (
              <div className="relative">
                <InteractiveHotspotImage
                  src={activeImage}
                  alt={project.title}
                  hotspots={categoryHotspots}
                  fallbackLabel={project.category}
                  fallbackTitle={project.title}
                  className="aspect-[4/3] w-full"
                  loading="eager"
                  onBackgroundClick={() => setLightboxOpen(true)}
                />
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={t.detail.openLightboxHint}
                  className="absolute end-4 bottom-4 z-10 inline-flex items-center gap-2 border border-white/20 bg-[#0B0D10]/80 px-3 py-1.5 text-xs text-[#F8F6F2] backdrop-blur-sm transition-colors hover:border-[#E4C77C] hover:text-[#E4C77C]"
                >
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {selectedIndex + 1} / {project.gallery.length}
                  </span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="group relative block aspect-[4/3] w-full overflow-hidden border border-white/10 bg-[#14171D] text-start"
                aria-label={t.detail.openLightboxHint}
              >
                <ArchitecturalImage
                  src={activeImage}
                  cmsKey={`project-gallery:${project.id}:${selectedIndex}`}
                  alt={project.title}
                  fallbackLabel={project.category}
                  fallbackTitle={project.title}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                  loading="eager"
                />
                <span className="absolute end-4 bottom-4 inline-flex items-center gap-2 border border-white/20 bg-[#0B0D10]/75 px-3 py-1.5 text-xs text-[#F8F6F2] backdrop-blur-sm transition-colors group-hover:border-[#E4C77C] group-hover:text-[#E4C77C]">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {selectedIndex + 1} / {project.gallery.length}
                  </span>
                </span>
              </button>
            )}

            {/* Thumbnails Grid */}
            <div>
              <div className="mb-3 flex items-center justify-between text-xs text-[#F8F6F2]/60">
                <span>{t.detail.galleryHeading}</span>
                <span>{t.detail.openLightboxHint}</span>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {project.gallery.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className={`aspect-[4/3] overflow-hidden border transition-all ${
                      idx === selectedIndex
                        ? "border-[#E4C77C] opacity-100"
                        : "border-white/10 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <ArchitecturalImage
                      src={img}
                      cmsKey={`project-gallery:${project.id}:${idx}`}
                      alt={`${project.title} — ${idx + 1}`}
                      compactFallback
                      className="h-full w-full"
                      hideAdminButton
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Project Video (from WordPress ACF video_embed) */}
            {videoSource && (
              <div className="border-t border-white/10 pt-8">
                <h2 className="font-editorial text-xl font-medium text-[#F8F6F2]">
                  {lang === "ar"
                    ? "فيديو المشروع"
                    : lang === "fa"
                      ? "ویدیوی پروژه"
                      : "Project Video"}
                </h2>
                <div className="mt-4 aspect-video w-full overflow-hidden border border-white/10 bg-[#14171D]">
                  {videoSource.kind === "iframe" ? (
                    <iframe
                      src={videoSource.src}
                      title={`${project.title} video`}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <video
                      src={videoSource.src}
                      controls
                      preload="metadata"
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
              </div>
            )}

            {/* Scope & Materials */}
            <div className="grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-2">
              <div>
                <h2 className="font-editorial text-xl font-medium text-[#F8F6F2]">
                  {t.detail.scopeHeading}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#F8F6F2]/75">
                  {project.scope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[#C8A24A]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-editorial text-xl font-medium text-[#F8F6F2]">
                  {t.detail.materialsHeading}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#F8F6F2]/75">
                  {project.materials.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[#C8A24A]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Specifications Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="border border-white/10 bg-[#14171D] p-6">
              <h2 className="font-editorial border-b border-white/10 pb-4 text-xl font-medium text-[#F8F6F2]">
                {t.detail.specsHeading}
              </h2>

              <dl className="divide-y divide-white/10 text-sm">
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-[#F8F6F2]/60">{t.detail.categoryLabel}</dt>
                  <dd className="text-end font-medium text-[#E4C77C]">{project.category}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-[#F8F6F2]/60">{t.detail.locationLabel}</dt>
                  <dd className="text-end font-medium text-[#F8F6F2]">{project.location}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-[#F8F6F2]/60">{t.detail.dateLabel}</dt>
                  <dd className="text-end font-medium text-[#F8F6F2]">{project.completedDate}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-[#F8F6F2]/60">{t.detail.galleryCountLabel}</dt>
                  <dd className="text-end tabular-nums font-medium text-[#F8F6F2]">
                    {project.gallery.length} {t.portfolio.photosUnit}
                  </dd>
                </div>
              </dl>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="lux-btn-gold mt-6 flex h-12 w-full items-center justify-center gap-2 bg-[#C8A24A] px-4 text-center text-xs font-semibold text-[#0B0D10] hover:bg-[#E4C77C] sm:text-sm"
              >
                <WhatsAppLogo className="h-4 w-4 shrink-0" />
                <span>{t.detail.whatsappSimilar}</span>
              </a>

              <Link
                to="/projects"
                className="lux-btn-outline mt-3 flex h-11 w-full items-center justify-center gap-2 border border-white/15 text-xs font-medium text-[#F8F6F2]/80 hover:border-[#C8A24A] hover:text-[#E4C77C]"
              >
                <BackIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.detail.backToProjects}</span>
              </Link>
            </div>
          </aside>
        </div>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <section className="mt-20 border-t border-white/10 pt-14">
            <h2 className="font-editorial text-3xl font-medium text-[#F8F6F2]">
              {t.detail.relatedHeading}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((rel) => (
                <ProjectCard key={rel.id} project={rel} variant="dark" />
              ))}
            </div>
          </section>
        )}
      </div>

      {lightboxOpen && (
        <Lightbox
          images={project.gallery}
          activeIndex={selectedIndex}
          title={project.title}
          categoryLabel={project.category}
          onClose={() => setLightboxOpen(false)}
          onSelectIndex={setSelectedIndex}
        />
      )}
    </div>
  );
}
