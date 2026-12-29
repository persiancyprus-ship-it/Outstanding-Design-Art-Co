import { REFUND_POLICY_PAGES } from "../data/pages";
import { useI18n } from "../lib/i18n";

export function RefundPolicyPage() {
  const { t, lang } = useI18n();
  const content = REFUND_POLICY_PAGES[lang];

  return (
    <div className="min-h-screen bg-[#F8F6F2] pt-36 pb-24 text-[#0B0D10] sm:pt-40">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <p className="text-xs font-medium tracking-[0.14em] text-[#8A6D2B]">{t.privacy.kicker}</p>
        <h1 className="font-editorial mt-3 text-4xl font-medium text-[#0B0D10] sm:text-5xl">
          {content.title}
        </h1>
        <p className="mt-3 text-sm text-[#0B0D10]/60">{content.subtitle}</p>
        <p className="mt-6 border-t border-black/10 pt-6 text-base leading-relaxed text-[#0B0D10]/80">
          {content.intro}
        </p>

        <div className="mt-10 space-y-8">
          {content.sections.map((section) => (
            <section key={section.heading} className="space-y-3 border-t border-black/10 pt-6">
              <h2 className="font-editorial text-2xl font-medium text-[#0B0D10]">
                {section.heading}
              </h2>
              <div className="space-y-3 text-sm leading-relaxed text-[#0B0D10]/75 sm:text-base">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
