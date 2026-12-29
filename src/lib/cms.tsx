import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { CategoryMeta, Language, Project } from "../types";

export interface CmsContactOverride {
  phoneDisplay?: string;
  email?: string;
  instagramHandle?: string;
}

export interface CmsData {
  version: 1;
  texts: Record<string, string>;
  images: Record<string, string>;
  projectOverrides: Record<string, Partial<Project>>;
  deletedProjectIds: string[];
  customProjects: Project[];
  categoryOverrides: Record<string, Partial<CategoryMeta>>;
  contact: CmsContactOverride;
}

const EMPTY_CMS: CmsData = {
  version: 1,
  texts: {},
  images: {},
  projectOverrides: {},
  deletedProjectIds: [],
  customProjects: [],
  categoryOverrides: {},
  contact: {},
};

const STORAGE_KEY = "oda_cms_v1";
const ADMIN_MODE_KEY = "oda_admin_mode";

export interface ImageEditorRequest {
  key: string;
  currentSrc: string;
  label?: string;
}

export interface TextEditorRequest {
  key: string;
  currentValue: string;
  label?: string;
  multiline?: boolean;
}

export interface ProjectEditorRequest {
  mode: "edit" | "create";
  project?: Project;
}

export interface CmsToast {
  kind: "success" | "error";
  message: string;
}

interface CmsContextValue {
  data: CmsData;
  adminMode: boolean;
  setAdminMode: (val: boolean) => void;
  toggleAdminMode: () => void;
  dashboardOpen: boolean;
  setDashboardOpen: (val: boolean) => void;

  imageEditor: ImageEditorRequest | null;
  openImageEditor: (req: ImageEditorRequest) => void;
  closeImageEditor: () => void;

  textEditor: TextEditorRequest | null;
  openTextEditor: (req: TextEditorRequest) => void;
  closeTextEditor: () => void;

  projectEditor: ProjectEditorRequest | null;
  openProjectEditor: (req: ProjectEditorRequest) => void;
  closeProjectEditor: () => void;

  getText: (key: string, fallback: string) => string;
  setText: (key: string, value: string) => void;
  resetText: (key: string) => void;

  getImage: (key: string, fallback: string) => string;
  setImage: (key: string, src: string) => void;
  resetImage: (key: string) => void;

  applyProjectOverrides: (projects: Project[], lang: Language) => Project[];
  resolveProject: (project: Project) => Project;
  saveProjectOverride: (id: string, patch: Partial<Project>, isCustom?: boolean) => void;
  createCustomProject: (project: Project) => void;
  deleteProject: (id: string, isCustom?: boolean) => void;
  restoreProject: (id: string) => void;

  applyCategoryOverrides: (categories: CategoryMeta[]) => CategoryMeta[];
  saveCategoryOverride: (key: string, patch: Partial<CategoryMeta>) => void;
  resetCategoryOverride: (key: string) => void;

  saveContactOverride: (patch: CmsContactOverride) => void;

  exportJson: () => string;
  importJson: (raw: string) => { ok: boolean; error?: string };
  resetAll: () => void;

  counts: {
    texts: number;
    images: number;
    projects: number;
    categories: number;
    total: number;
  };
  toast: CmsToast | null;
  notify: (kind: "success" | "error", message: string) => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

function sanitizeCmsData(raw: unknown): CmsData {
  if (!raw || typeof raw !== "object") return EMPTY_CMS;
  const obj = raw as Partial<CmsData>;
  return {
    version: 1,
    texts: obj.texts && typeof obj.texts === "object" ? obj.texts : {},
    images: obj.images && typeof obj.images === "object" ? obj.images : {},
    projectOverrides:
      obj.projectOverrides && typeof obj.projectOverrides === "object" ? obj.projectOverrides : {},
    deletedProjectIds: Array.isArray(obj.deletedProjectIds)
      ? obj.deletedProjectIds.filter((x): x is string => typeof x === "string")
      : [],
    customProjects: Array.isArray(obj.customProjects) ? obj.customProjects : [],
    categoryOverrides:
      obj.categoryOverrides && typeof obj.categoryOverrides === "object"
        ? obj.categoryOverrides
        : {},
    contact: obj.contact && typeof obj.contact === "object" ? obj.contact : {},
  };
}

function loadInitialData(): CmsData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_CMS;
    return sanitizeCmsData(JSON.parse(raw));
  } catch {
    return EMPTY_CMS;
  }
}

function loadInitialAdminMode(): boolean {
  try {
    return localStorage.getItem(ADMIN_MODE_KEY) === "1";
  } catch {
    return false;
  }
}

export function CmsProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<CmsData>(loadInitialData);
  const [adminMode, setAdminModeState] = useState<boolean>(loadInitialAdminMode);
  const [dashboardOpen, setDashboardOpen] = useState(false);

  const [imageEditor, setImageEditor] = useState<ImageEditorRequest | null>(null);
  const [textEditor, setTextEditor] = useState<TextEditorRequest | null>(null);
  const [projectEditor, setProjectEditor] = useState<ProjectEditorRequest | null>(null);
  const [toast, setToast] = useState<CmsToast | null>(null);

  const notify = useCallback((kind: "success" | "error", message: string) => {
    setToast({ kind, message });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(id);
  }, [toast]);

  const persistData = useCallback(
    (updater: (prev: CmsData) => CmsData, successMsg?: string) => {
      setData((prev) => {
        const next = updater(prev);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
          if (successMsg) notify("success", successMsg);
        } catch {
          notify(
            "error",
            "حجم ذخیره‌سازی مرورگر پر شده است. از تصویر کوچک‌تر یا لینک تصویر استفاده کنید. (Browser storage quota reached.)"
          );
          return prev;
        }
        return next;
      });
    },
    [notify]
  );

  const setAdminMode = useCallback((val: boolean) => {
    setAdminModeState(val);
    try {
      localStorage.setItem(ADMIN_MODE_KEY, val ? "1" : "0");
    } catch {
      // ignore
    }
  }, []);

  const toggleAdminMode = useCallback(() => {
    setAdminModeState((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(ADMIN_MODE_KEY, next ? "1" : "0");
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  // Keyboard shortcut: Ctrl+Shift+A / Cmd+Shift+A to toggle Admin Mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "a") {
        const target = e.target as HTMLElement | null;
        if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
        e.preventDefault();
        toggleAdminMode();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleAdminMode]);

  const getText = useCallback(
    (key: string, fallback: string) => {
      const override = data.texts[key];
      return override !== undefined ? override : fallback;
    },
    [data.texts]
  );

  const setText = useCallback(
    (key: string, value: string) => {
      persistData(
        (prev) => ({
          ...prev,
          texts: { ...prev.texts, [key]: value },
        }),
        "متن با موفقیت ذخیره شد · Text saved"
      );
    },
    [persistData]
  );

  const resetText = useCallback(
    (key: string) => {
      persistData(
        (prev) => {
          const nextTexts = { ...prev.texts };
          delete nextTexts[key];
          return { ...prev, texts: nextTexts };
        },
        "متن به حالت اولیه بازگردانده شد · Text reset"
      );
    },
    [persistData]
  );

  const getImage = useCallback(
    (key: string, fallback: string) => {
      const byKey = data.images[key];
      if (byKey) return byKey;
      const bySrc = data.images[fallback];
      return bySrc || fallback;
    },
    [data.images]
  );

  const setImage = useCallback(
    (key: string, src: string) => {
      persistData(
        (prev) => ({
          ...prev,
          images: { ...prev.images, [key]: src.trim() },
        }),
        "تصویر با موفقیت ذخیره شد · Image saved"
      );
    },
    [persistData]
  );

  const resetImage = useCallback(
    (key: string) => {
      persistData(
        (prev) => {
          const nextImages = { ...prev.images };
          delete nextImages[key];
          return { ...prev, images: nextImages };
        },
        "تصویر اصلی بازگردانده شد · Image reset"
      );
    },
    [persistData]
  );

  const resolveProject = useCallback(
    (project: Project): Project => {
      const override = data.projectOverrides[project.id];
      if (!override) return project;
      return {
        ...project,
        ...override,
        id: project.id,
        slug: project.slug,
        gallery: Array.isArray(override.gallery) ? override.gallery : project.gallery,
      };
    },
    [data.projectOverrides]
  );

  const applyProjectOverrides = useCallback(
    (projects: Project[], lang: Language): Project[] => {
      const deleted = new Set(data.deletedProjectIds);
      const base = projects
        .filter((p) => !deleted.has(p.id))
        .map((p) => resolveProject(p));
      const customForLang = data.customProjects
        .filter((p) => p.lang === lang && !deleted.has(p.id))
        .map((p) => resolveProject(p));
      return [...customForLang, ...base];
    },
    [data.customProjects, data.deletedProjectIds, resolveProject]
  );

  const saveProjectOverride = useCallback(
    (id: string, patch: Partial<Project>, isCustom?: boolean) => {
      persistData(
        (prev) => {
          if (isCustom || prev.customProjects.some((p) => p.id === id)) {
            return {
              ...prev,
              customProjects: prev.customProjects.map((p) =>
                p.id === id ? { ...p, ...patch, id: p.id } : p
              ),
            };
          }
          const existing = prev.projectOverrides[id] ?? {};
          return {
            ...prev,
            projectOverrides: {
              ...prev.projectOverrides,
              [id]: { ...existing, ...patch },
            },
          };
        },
        "تغییرات پروژه ذخیره شد · Project saved"
      );
    },
    [persistData]
  );

  const createCustomProject = useCallback(
    (project: Project) => {
      persistData(
        (prev) => ({
          ...prev,
          customProjects: [project, ...prev.customProjects],
        }),
        "پروژه جدید اضافه شد · New project added"
      );
    },
    [persistData]
  );

  const deleteProject = useCallback(
    (id: string, isCustom?: boolean) => {
      persistData(
        (prev) => {
          if (isCustom || prev.customProjects.some((p) => p.id === id)) {
            return {
              ...prev,
              customProjects: prev.customProjects.filter((p) => p.id !== id),
            };
          }
          if (prev.deletedProjectIds.includes(id)) return prev;
          return {
            ...prev,
            deletedProjectIds: [...prev.deletedProjectIds, id],
          };
        },
        "پروژه حذف/مخفی شد · Project removed"
      );
    },
    [persistData]
  );

  const restoreProject = useCallback(
    (id: string) => {
      persistData(
        (prev) => ({
          ...prev,
          deletedProjectIds: prev.deletedProjectIds.filter((x) => x !== id),
        }),
        "پروژه بازگردانده شد · Project restored"
      );
    },
    [persistData]
  );

  const applyCategoryOverrides = useCallback(
    (categories: CategoryMeta[]): CategoryMeta[] => {
      return categories.map((cat) => {
        const override = data.categoryOverrides[cat.key];
        if (!override) return cat;
        return { ...cat, ...override, key: cat.key };
      });
    },
    [data.categoryOverrides]
  );

  const saveCategoryOverride = useCallback(
    (key: string, patch: Partial<CategoryMeta>) => {
      persistData(
        (prev) => ({
          ...prev,
          categoryOverrides: {
            ...prev.categoryOverrides,
            [key]: { ...(prev.categoryOverrides[key] ?? {}), ...patch },
          },
        }),
        "دسته‌بندی ذخیره شد · Category saved"
      );
    },
    [persistData]
  );

  const resetCategoryOverride = useCallback(
    (key: string) => {
      persistData(
        (prev) => {
          const next = { ...prev.categoryOverrides };
          delete next[key];
          return { ...prev, categoryOverrides: next };
        },
        "دسته‌بندی بازگردانی شد · Category reset"
      );
    },
    [persistData]
  );

  const saveContactOverride = useCallback(
    (patch: CmsContactOverride) => {
      persistData(
        (prev) => ({
          ...prev,
          contact: { ...prev.contact, ...patch },
        }),
        "اطلاعات تماس ذخیره شد · Contact updated"
      );
    },
    [persistData]
  );

  const exportJson = useCallback(() => JSON.stringify(data, null, 2), [data]);

  const importJson = useCallback(
    (raw: string): { ok: boolean; error?: string } => {
      try {
        const parsed = JSON.parse(raw);
        const clean = sanitizeCmsData(parsed);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
        setData(clean);
        notify("success", "نسخه پشتیبان با موفقیت بارگذاری شد · Backup imported");
        return { ok: true };
      } catch {
        return { ok: false, error: "فایل JSON نامعتبر است. (Invalid JSON file.)" };
      }
    },
    [notify]
  );

  const resetAll = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setData(EMPTY_CMS);
    notify("success", "تمام تغییرات به حالت اولیه بازگردانده شد · All changes reset");
  }, [notify]);

  const counts = useMemo(() => {
    const texts = Object.keys(data.texts).length;
    const images = Object.keys(data.images).length;
    const projects =
      Object.keys(data.projectOverrides).length +
      data.customProjects.length +
      data.deletedProjectIds.length;
    const categories = Object.keys(data.categoryOverrides).length;
    return { texts, images, projects, categories, total: texts + images + projects + categories };
  }, [data]);

  const value = useMemo<CmsContextValue>(
    () => ({
      data,
      adminMode,
      setAdminMode,
      toggleAdminMode,
      dashboardOpen,
      setDashboardOpen,
      imageEditor,
      openImageEditor: setImageEditor,
      closeImageEditor: () => setImageEditor(null),
      textEditor,
      openTextEditor: setTextEditor,
      closeTextEditor: () => setTextEditor(null),
      projectEditor,
      openProjectEditor: setProjectEditor,
      closeProjectEditor: () => setProjectEditor(null),
      getText,
      setText,
      resetText,
      getImage,
      setImage,
      resetImage,
      applyProjectOverrides,
      resolveProject,
      saveProjectOverride,
      createCustomProject,
      deleteProject,
      restoreProject,
      applyCategoryOverrides,
      saveCategoryOverride,
      resetCategoryOverride,
      saveContactOverride,
      exportJson,
      importJson,
      resetAll,
      counts,
      toast,
      notify,
    }),
    [
      data,
      adminMode,
      setAdminMode,
      toggleAdminMode,
      dashboardOpen,
      imageEditor,
      textEditor,
      projectEditor,
      getText,
      setText,
      resetText,
      getImage,
      setImage,
      resetImage,
      applyProjectOverrides,
      resolveProject,
      saveProjectOverride,
      createCustomProject,
      deleteProject,
      restoreProject,
      applyCategoryOverrides,
      saveCategoryOverride,
      resetCategoryOverride,
      saveContactOverride,
      exportJson,
      importJson,
      resetAll,
      counts,
      toast,
      notify,
    ]
  );

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
}

export function useCms() {
  const ctx = useContext(CmsContext);
  if (!ctx) throw new Error("useCms must be used inside CmsProvider");
  return ctx;
}
