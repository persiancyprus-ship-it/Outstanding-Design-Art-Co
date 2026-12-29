import React, { createContext, useCallback, useContext, useEffect, useMemo } from "react";
import { getProjectBySlug, getTranslatedProject } from "../data/projects";
import { UI_COPY } from "../data/translations";
import type { Language } from "../types";
import { localizePath, useRouter } from "./router";

interface I18nContextValue {
  lang: Language;
  dir: "ltr" | "rtl";
  isRTL: boolean;
  t: (typeof UI_COPY)["en"];
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const STORAGE_KEY = "oda_lang";

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
}

function upsertLink(hreflang: string, href: string) {
  const selector = `link[rel="alternate"][hreflang="${hreflang}"]`;
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    el.rel = "alternate";
    el.hreflang = hreflang;
    document.head.appendChild(el);
  }
  el.href = href;
}

function getSeoMeta(pathname: string, lang: Language): { title: string; description: string } {
  const brand = UI_COPY[lang].brand;
  if (pathname === "/projects") {
    return {
      title: `${UI_COPY[lang].portfolio.heading} | ${brand}`,
      description: UI_COPY[lang].portfolio.description,
    };
  }
  if (pathname.startsWith("/projects/")) {
    const slug = decodeURIComponent(pathname.replace("/projects/", ""));
    const project = getProjectBySlug(slug);
    if (project) {
      return {
        title: `${project.title} | ${brand}`,
        description: project.summary,
      };
    }
  }
  if (pathname === "/services") {
    return {
      title: `${UI_COPY[lang].nav.services} | ${brand}`,
      description: UI_COPY[lang].servicesHome.description,
    };
  }
  if (pathname === "/studio") {
    return {
      title: `${UI_COPY[lang].nav.studio} | ${brand}`,
      description:
        lang === "ar"
          ? "استوديو تفاعلي ثلاثي الأبعاد لاختيار خامات MDF وقشور الخشب والرخام وتخصيص الخزائن والمطابخ ووحدات التلفاز في مسقط."
          : lang === "fa"
            ? "استودیو سه‌بعدی تعاملی برای بررسی و انتخاب متریال MDF، چوب و سنگ در کلوزت، آشپزخانه و تی‌وی وال."
            : "Interactive 3D MDF, wood veneer, marble, and hardware configurator for bespoke closets, kitchens, and TV walls in Muscat.",
    };
  }
  if (pathname === "/about") {
    return {
      title: `${UI_COPY[lang].nav.about} | ${brand}`,
      description: UI_COPY[lang].footer.description,
    };
  }
  if (pathname === "/contact") {
    return {
      title: `${UI_COPY[lang].nav.contact} | ${brand}`,
      description: UI_COPY[lang].contact.description,
    };
  }
  if (pathname === "/privacy-policy") {
    return {
      title: `${UI_COPY[lang].footer.privacyLink} | ${brand}`,
      description: UI_COPY[lang].footer.description,
    };
  }
  if (pathname === "/refund-and-returns-policy") {
    return {
      title: `${
        lang === "ar"
          ? "سياسة الاسترداد والإرجاع"
          : lang === "fa"
            ? "سیاست بازگشت وجه و لغو سفارش"
            : "Refund and Returns Policy"
      } | ${brand}`,
      description: UI_COPY[lang].footer.description,
    };
  }
  if (pathname === "/blog") {
    return {
      title: `${
        lang === "ar"
          ? "المقالات وأدلة التصميم"
          : lang === "fa"
            ? "وبلاگ و راهنماهای طراحی"
            : "Design Notes & Guides"
      } | ${brand}`,
      description: UI_COPY[lang].footer.description,
    };
  }
  return {
    title:
      lang === "ar"
        ? "فن التصميم المتميّز — تنسيق المساحات الحديثة | مسقط، عُمان"
        : lang === "fa"
          ? "هنر طراحی متمایز — چیدمان فضاهای مدرن | مسقط، عمان"
          : "Outstanding Design Art — Modern Space Styling | Muscat, Oman",
    description: UI_COPY[lang].tagline,
  };
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const { pathname, search, urlLocale, navigate } = useRouter();
  const lang: Language = urlLocale ?? "en";

  // Persist last chosen language for convenience without desyncing from URL
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  // If the current project slug belongs to a specific language, sync language or keep consistent
  useEffect(() => {
    const dir = lang === "en" ? "ltr" : "rtl";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;

    const { title, description } = getSeoMeta(pathname, lang);
    document.title = title;
    upsertMeta('meta[name="description"]', { name: "description", content: description });
    upsertMeta('meta[property="og:title"]', { property: "og:title", content: title });
    upsertMeta('meta[property="og:description"]', {
      property: "og:description",
      content: description,
    });

    // Update hreflang alternates for current route
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    let enPath = localizePath(pathname, "en");
    let arPath = localizePath(pathname, "ar");
    let faPath = localizePath(pathname, "fa");

    if (pathname.startsWith("/projects/")) {
      const slug = decodeURIComponent(pathname.replace("/projects/", ""));
      const project = getProjectBySlug(slug);
      if (project) {
        const enTwin = getTranslatedProject(project, "en");
        const arTwin = getTranslatedProject(project, "ar");
        const faTwin = getTranslatedProject(project, "fa");
        if (enTwin) enPath = localizePath(`/projects/${enTwin.slug}`, "en");
        if (arTwin) arPath = localizePath(`/projects/${arTwin.slug}`, "ar");
        if (faTwin) faPath = localizePath(`/projects/${faTwin.slug}`, "fa");
      }
    }

    upsertLink("en", `${origin}${enPath}${search}`);
    upsertLink("ar", `${origin}${arPath}${search}`);
    upsertLink("fa", `${origin}${faPath}${search}`);
    upsertLink("x-default", `${origin}${enPath}${search}`);

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, pathname, search]);

  const switchWithTwinProject = useCallback(
    (nextLang: Language) => {
      let nextBasePath = pathname;
      if (pathname.startsWith("/projects/")) {
        const currentSlug = decodeURIComponent(pathname.replace("/projects/", ""));
        const currentProject = getProjectBySlug(currentSlug);
        if (currentProject) {
          const twin = getTranslatedProject(currentProject, nextLang);
          if (twin) {
            nextBasePath = `/projects/${twin.slug}`;
          }
        }
      }
      const target = `${localizePath(nextBasePath, nextLang)}${search}`;
      navigate(target, { replace: true, raw: true, preserveScroll: true });
    },
    [pathname, search, navigate]
  );

  const toggleLanguage = useCallback(() => {
    switchWithTwinProject(lang === "en" ? "ar" : "en");
  }, [lang, switchWithTwinProject]);

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      dir: lang === "en" ? "ltr" : "rtl",
      isRTL: lang !== "en",
      t: UI_COPY[lang],
      toggleLanguage,
      setLanguage: switchWithTwinProject,
    }),
    [lang, toggleLanguage, switchWithTwinProject]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
