import { ArrowLeft, ArrowRight, ImagePlus } from "lucide-react";
import { AnimatedCounter } from "../components/AnimatedCounter";
import { ArchitecturalImage } from "../components/ArchitecturalImage";
import { CompanyProfileButton } from "../components/CompanyProfileButton";
import { EditableText } from "../components/EditableText";
import { ScrollReveal } from "../components/ScrollReveal";
import { ABOUT_PAGES, CO_FOUNDERS, CORE_VALUES } from "../data/pages";
import { COMPANY_STATS } from "../data/translations";
import { useCms } from "../lib/cms";
import { useI18n } from "../lib/i18n";
import { Link } from "../lib/router";

import { STUDIO_MEDIA } from "../assets";

const STUDIO_IMAGE = STUDIO_MEDIA.craftDetail;

export function AboutPage() {
  const { t, lang, isRTL } = useI18n();
  const { adminMode, getImage, openImageEditor } = useCms();
  const content = ABOUT_PAGES[lang];
  const DirArrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen bg-[#0B0D10] pt-36 pb-20 sm:pt-40">
      {/* Header Split */}
      <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.14em] text-[#E4C77C]">
              <EditableText
                cmsKey={`${lang}:about.kicker`}
                fallback={t.about.kicker}
                label="About Kicker"
              />
            </p>
            <h1 className="font-editorial mt-3 text-4xl font-medium text-[#F8F6F2] sm:text-5xl">
              <EditableText
                cmsKey={`${lang}:about.title`}
                fallback={content.title}
                label="About Title"
              />
            </h1>
            <p className="mt-4 text-base text-[#E4C77C]/90">
              <EditableText
                cmsKey={`${lang}:about.subtitle`}
                fallback={content.subtitle}
                label="About Subtitle"
              />
            </p>
            <p className="mt-6 text-sm leading-relaxed text-[#F8F6F2]/75 sm:text-base">
              <EditableText
                cmsKey={`${lang}:about.intro`}
                fallback={content.intro}
                label="About Intro"
                multiline
              />
            </p>
            <div className="mt-7">
              <CompanyProfileButton variant="outline" />
            </div>
          </div>

          <div className="lg:col-span-6">
            <ArchitecturalImage
              src={STUDIO_IMAGE}
              alt={content.title}
              className="aspect-[4/3] w-full border border-white/10 lg:h-full"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Full-width Stats Band */}
      <section className="border-y border-white/10 bg-[#14171D] py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {COMPANY_STATS.map((stat) => (
              <div key={stat.key} className="space-y-1.5 border-e border-white/10 pe-6 last:border-e-0">
                <p className="font-editorial text-4xl font-semibold text-[#E4C77C] sm:text-5xl">
                  <AnimatedCounter target={stat.target} prefix={stat.prefix} suffix={stat.suffix} />
                </p>
                <p className="text-sm text-[#F8F6F2]/75">
                  {lang === "ar" ? stat.arLabel : lang === "fa" ? stat.faLabel : stat.enLabel}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Story Sections */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {content.sections.map((section, idx) => (
            <ScrollReveal key={section.heading} delay={idx * 80}>
              <div className="h-full border border-white/10 bg-[#14171D] p-7 sm:p-9">
                <h2 className="font-editorial text-2xl font-medium text-[#F8F6F2] sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#F8F6F2]/75 sm:text-base">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm text-[#F8F6F2]/80">
                    {section.bullets.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 bg-[#C8A24A]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Company Core Values */}
        <div className="mt-16 border-t border-white/10 pt-14">
          <p className="text-xs font-medium tracking-[0.14em] text-[#E4C77C]">
            {lang === "ar"
              ? "القيم الأساسية للشركة"
              : lang === "fa"
                ? "ارزش‌های بنیادین شرکت"
                : "Company Core Values"}
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val, idx) => (
              <ScrollReveal key={val.enTitle} delay={idx * 55}>
                <div className="lux-card h-full border border-white/10 bg-[#14171D] p-6">
                  <span className="font-editorial text-sm tabular-nums text-[#E4C77C]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-editorial mt-3 text-xl font-medium text-[#F8F6F2]">
                    {lang === "ar" ? val.arTitle : lang === "fa" ? val.faTitle : val.enTitle}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F8F6F2]/70">
                    {lang === "ar"
                      ? val.arDescription
                      : lang === "fa"
                        ? val.faDescription
                        : val.enDescription}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Company Co-Founders */}
        <div className="mt-16 border-t border-white/10 pt-14">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#E4C77C]">
              {lang === "ar"
                ? "المؤسسون المشاركون"
                : lang === "fa"
                  ? "هم‌بنیان‌گذاران استودیو"
                  : "Company Co-Founders"}
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-medium text-[#F5F2EB] sm:text-4xl">
              {lang === "ar"
                ? "قيادة تجمع بين الخبرة الدولية والحِرفية"
                : lang === "fa"
                  ? "ترکیب تجربه بین‌المللی و مهارت اجرایی"
                  : "Leadership Built on International Experience"}
            </h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {CO_FOUNDERS.map((founder, idx) => {
              const founderName =
                lang === "ar" ? founder.arName : lang === "fa" ? founder.faName : founder.enName;
              const founderRole =
                lang === "ar" ? founder.arRole : lang === "fa" ? founder.faRole : founder.enRole;
              const founderBio =
                lang === "ar" ? founder.arBio : lang === "fa" ? founder.faBio : founder.enBio;
              const avatarSrc = getImage(`founder:${founder.id}`, founder.avatar);
              return (
                <ScrollReveal key={founder.id} delay={idx * 70}>
                  <div className="lux-card h-full border border-white/10 bg-[#14171D] p-7">
                    <div className="flex items-center gap-4">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden border border-[#C8A24A]/50 bg-[#0B0D10] shadow-[0_6px_18px_rgba(0,0,0,0.4)] sm:h-20 sm:w-20">
                        <img
                          src={avatarSrc}
                          alt={founderName}
                          className="h-full w-full object-cover object-top"
                        />
                        {adminMode && (
                          <button
                            type="button"
                            onClick={() =>
                              openImageEditor({
                                key: `founder:${founder.id}`,
                                currentSrc: avatarSrc,
                                label: founderName,
                              })
                            }
                            aria-label={`Edit portrait: ${founderName}`}
                            title="تغییر تصویر / Edit image"
                            className="absolute inset-x-1 bottom-1 inline-flex items-center justify-center gap-1 rounded-full border border-[#E8CC7D]/85 bg-[#090A0D]/90 px-1.5 py-0.5 text-[9px] font-semibold text-[#E8CC7D] transition-colors hover:bg-[#D4AF37] hover:text-[#090A0D]"
                          >
                            <ImagePlus className="h-2.5 w-2.5" aria-hidden="true" />
                            <span>تصویر</span>
                          </button>
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-editorial text-2xl font-medium text-[#F8F6F2]">
                          <EditableText
                            cmsKey={`${lang}:founder.${founder.id}.name`}
                            fallback={founderName}
                            label={`Founder Name: ${founderName}`}
                          />
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#E4C77C]">
                          <EditableText
                            cmsKey={`${lang}:founder.${founder.id}.role`}
                            fallback={founderRole}
                            label={`Founder Role: ${founderName}`}
                          />
                        </p>
                      </div>
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-[#F8F6F2]/75">
                      <EditableText
                        cmsKey={`${lang}:founder.${founder.id}.bio`}
                        fallback={founderBio}
                        label={`Founder Bio: ${founderName}`}
                        multiline
                      />
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 border border-white/10 bg-[#14171D] px-6 py-12 text-center sm:px-10">
          <h2 className="font-editorial text-3xl font-medium text-[#F8F6F2]">
            {t.about.ctaHeading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#F8F6F2]/70 sm:text-base">
            {t.about.ctaDesc}
          </p>
          <Link
            to="/projects"
            className="lux-btn-gold mt-7 inline-flex h-12 items-center gap-2.5 bg-[#C8A24A] px-7 text-sm font-semibold text-[#0B0D10] hover:bg-[#E4C77C]"
          >
            <span>{t.about.ctaBtn}</span>
            <DirArrow className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
