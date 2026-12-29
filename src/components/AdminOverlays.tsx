import {
  Check,
  Download,
  ImagePlus,
  LayoutDashboard,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { BRAND } from "../config";
import { getProjectsByLang } from "../data/projects";
import { CATEGORY_LIST } from "../data/translations";
import { useCms } from "../lib/cms";
import { useI18n } from "../lib/i18n";
import type { Language, Project, ProjectCategoryKey } from "../types";

async function compressImageToDataUrl(file: File, maxDim = 1280, quality = 0.8): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Read error"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image"));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function ImageEditorModal() {
  const { imageEditor, closeImageEditor, setImage, resetImage, data, notify } = useCms();
  const { lang } = useI18n();
  const [urlInput, setUrlInput] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (imageEditor) {
      setUrlInput(imageEditor.currentSrc);
    }
  }, [imageEditor]);

  if (!imageEditor) return null;

  const hasOverride = Boolean(data.images[imageEditor.key]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      notify("error", lang === "fa" ? "لطفاً یک فایل تصویر انتخاب کنید." : "Please select an image file.");
      return;
    }
    setBusy(true);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setUrlInput(dataUrl);
    } catch {
      notify("error", lang === "fa" ? "خواندن تصویر ناموفق بود." : "Could not process image.");
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = urlInput.trim();
    if (!cleaned) return;
    setImage(imageEditor.key, cleaned);
    closeImageEditor();
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={closeImageEditor}
    >
      <form
        onSubmit={handleSave}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg border border-[#D4AF37]/45 bg-[#090A0D] p-6 text-[#F5F2EB] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <p className="text-[11px] font-semibold text-[#E8CC7D]">
              {lang === "fa" ? "ویرایش تصویر" : lang === "ar" ? "تعديل الصورة" : "Edit Image"}
            </p>
            <p className="mt-0.5 truncate text-xs text-[#F5F2EB]/60">
              {imageEditor.label || imageEditor.key}
            </p>
          </div>
          <button
            type="button"
            onClick={closeImageEditor}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center text-[#F5F2EB]/70 hover:text-[#E8CC7D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Live Preview */}
        <div className="mt-5 aspect-[16/10] w-full overflow-hidden border border-white/10 bg-[#121418]">
          {urlInput ? (
            <img
              src={urlInput}
              alt="Preview"
              className="h-full w-full object-cover"
            />
          ) : null}
        </div>

        {/* Upload Button */}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={(e) => void handleFileChange(e)}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={busy}
            className="inline-flex h-10 items-center gap-2 border border-[#D4AF37]/60 bg-[#D4AF37]/12 px-4 text-xs font-semibold text-[#E8CC7D] hover:bg-[#D4AF37]/25"
          >
            <ImagePlus className="h-4 w-4" />
            <span>
              {busy
                ? lang === "fa"
                  ? "در حال بهینه‌سازی..."
                  : "Optimizing..."
                : lang === "fa"
                  ? "آپلود تصویر از سیستم"
                  : lang === "ar"
                    ? "رفع صورة من الجهاز"
                    : "Upload from Device"}
            </span>
          </button>
          <span className="text-[11px] text-[#F5F2EB]/50">
            {lang === "fa" ? "یا لینک تصویر را وارد کنید:" : "or paste image URL:"}
          </span>
        </div>

        <input
          type="text"
          dir="ltr"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          placeholder="https://... or /assets/..."
          className="mt-3 h-10 w-full border border-white/15 bg-[#121418] px-3 text-xs text-[#F5F2EB] placeholder:text-[#F5F2EB]/35 focus:border-[#D4AF37] focus:outline-none"
        />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            {hasOverride && (
              <button
                type="button"
                onClick={() => {
                  resetImage(imageEditor.key);
                  closeImageEditor();
                }}
                className="inline-flex h-10 items-center gap-1.5 border border-white/15 px-3 text-xs text-[#F5F2EB]/75 hover:border-[#E8CC7D] hover:text-[#E8CC7D]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{lang === "fa" ? "بازگردانی اصلی" : lang === "ar" ? "استعادة الأصل" : "Reset"}</span>
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={closeImageEditor}
              className="h-10 border border-white/15 px-4 text-xs text-[#F5F2EB]/75 hover:text-[#F5F2EB]"
            >
              {lang === "fa" ? "انصراف" : lang === "ar" ? "إلغاء" : "Cancel"}
            </button>
            <button
              type="submit"
              className="inline-flex h-10 items-center gap-1.5 bg-[#D4AF37] px-5 text-xs font-semibold text-[#090A0D] hover:bg-[#E8CC7D]"
            >
              <Check className="h-4 w-4" />
              <span>{lang === "fa" ? "ذخیره تصویر" : lang === "ar" ? "حفظ الصورة" : "Save Image"}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

function TextEditorModal() {
  const { textEditor, closeTextEditor, setText, resetText, data } = useCms();
  const { lang } = useI18n();
  const [val, setVal] = useState("");

  useEffect(() => {
    if (textEditor) setVal(textEditor.currentValue);
  }, [textEditor]);

  if (!textEditor) return null;

  const hasOverride = data.texts[textEditor.key] !== undefined;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setText(textEditor.key, val);
    closeTextEditor();
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={closeTextEditor}
    >
      <form
        onSubmit={handleSave}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg border border-[#D4AF37]/45 bg-[#090A0D] p-6 text-[#F5F2EB] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <p className="text-[11px] font-semibold text-[#E8CC7D]">
              {lang === "fa" ? "ویرایش متن" : lang === "ar" ? "تعديل النص" : "Edit Text"}
            </p>
            <p className="mt-0.5 text-xs text-[#F5F2EB]/60">{textEditor.label || textEditor.key}</p>
          </div>
          <button
            type="button"
            onClick={closeTextEditor}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center text-[#F5F2EB]/70 hover:text-[#E8CC7D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {textEditor.multiline ? (
          <textarea
            rows={5}
            autoFocus
            value={val}
            onChange={(e) => setVal(e.target.value)}
            className="mt-5 w-full resize-y border border-white/15 bg-[#121418] p-3.5 text-sm leading-relaxed text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
          />
        ) : (
          <input
            type="text"
            autoFocus
            value={val}
            onChange={(e) => setVal(e.target.value)}
            className="mt-5 h-11 w-full border border-white/15 bg-[#121418] px-3.5 text-sm text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
          />
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            {hasOverride && (
              <button
                type="button"
                onClick={() => {
                  resetText(textEditor.key);
                  closeTextEditor();
                }}
                className="inline-flex h-10 items-center gap-1.5 border border-white/15 px-3 text-xs text-[#F5F2EB]/75 hover:border-[#E8CC7D] hover:text-[#E8CC7D]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{lang === "fa" ? "بازگردانی اصلی" : lang === "ar" ? "استعادة الأصل" : "Reset"}</span>
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={closeTextEditor}
              className="h-10 border border-white/15 px-4 text-xs text-[#F5F2EB]/75 hover:text-[#F5F2EB]"
            >
              {lang === "fa" ? "انصراف" : lang === "ar" ? "إلغاء" : "Cancel"}
            </button>
            <button
              type="submit"
              className="inline-flex h-10 items-center gap-1.5 bg-[#D4AF37] px-5 text-xs font-semibold text-[#090A0D] hover:bg-[#E8CC7D]"
            >
              <Check className="h-4 w-4" />
              <span>{lang === "fa" ? "ذخیره متن" : lang === "ar" ? "حفظ النص" : "Save Text"}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

function ProjectEditorModal() {
  const {
    projectEditor,
    closeProjectEditor,
    saveProjectOverride,
    createCustomProject,
    deleteProject,
    data,
    notify,
  } = useCms();
  const { lang } = useI18n();

  const [title, setTitle] = useState("");
  const [categoryKey, setCategoryKey] = useState<ProjectCategoryKey>("closet");
  const [location, setLocation] = useState("");
  const [completedDate, setCompletedDate] = useState("");
  const [summary, setSummary] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [gallery, setGallery] = useState<string[]>([]);
  const [newGalleryUrl, setNewGalleryUrl] = useState("");
  const [featured, setFeatured] = useState(false);

  const coverFileRef = useRef<HTMLInputElement>(null);
  const galleryFileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!projectEditor) return;
    if (projectEditor.mode === "edit" && projectEditor.project) {
      const p = projectEditor.project;
      setTitle(p.title);
      setCategoryKey(p.categoryKey);
      setLocation(p.location);
      setCompletedDate(p.completedDate);
      setSummary(p.summary);
      setCoverImage(p.coverImage);
      setGallery(p.gallery ?? []);
      setFeatured(Boolean(p.featured));
    } else {
      setTitle("");
      setCategoryKey("closet");
      setLocation(lang === "ar" ? "بوشر، مسقط" : lang === "fa" ? "بوشر، مسقط" : "Bawshar, Muscat, Oman");
      setCompletedDate(new Date().toISOString().slice(0, 10));
      setSummary("");
      setCoverImage("/assets/aistudio/image_055cd418.png");
      setGallery(["/assets/aistudio/image_055cd418.png"]);
      setFeatured(true);
    }
    setNewGalleryUrl("");
  }, [projectEditor, lang]);

  if (!projectEditor) return null;

  const isEdit = projectEditor.mode === "edit" && projectEditor.project;
  const isCustom =
    isEdit && data.customProjects.some((p) => p.id === projectEditor.project?.id);

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await compressImageToDataUrl(file);
      setCoverImage(url);
    } catch {
      notify("error", lang === "fa" ? "خطا در آپلود کاور." : "Cover upload failed.");
    } finally {
      e.target.value = "";
    }
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await compressImageToDataUrl(file, 1100, 0.78);
      setGallery((prev) => [...prev, url]);
    } catch {
      notify("error", lang === "fa" ? "خطا در آپلود تصویر." : "Image upload failed.");
    } finally {
      e.target.value = "";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      notify("error", lang === "fa" ? "عنوان پروژه الزامی است." : "Project title is required.");
      return;
    }
    const catMeta = CATEGORY_LIST.find((c) => c.key === categoryKey) ?? CATEGORY_LIST[0];
    const catLabel = lang === "ar" ? catMeta.ar : lang === "fa" ? catMeta.fa : catMeta.en;
    const finalGallery = gallery.length > 0 ? gallery : coverImage ? [coverImage] : [];

    if (isEdit && projectEditor.project) {
      saveProjectOverride(
        projectEditor.project.id,
        {
          title: title.trim(),
          categoryKey,
          category: catLabel,
          location: location.trim(),
          completedDate: completedDate.trim(),
          summary: summary.trim(),
          coverImage: coverImage.trim(),
          gallery: finalGallery,
          featured,
        },
        Boolean(isCustom)
      );
    } else {
      const id = `custom-${Date.now()}`;
      const slugBase = title
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9\u0600-\u06FF]+/gi, "-")
        .replace(/^-|-$/g, "") || id;
      const newProject: Project = {
        id,
        slug: `${slugBase}-${Date.now().toString().slice(-4)}`,
        lang: lang as Language,
        title: title.trim(),
        categoryKey,
        category: catLabel,
        location: location.trim(),
        completedDate: completedDate.trim(),
        summary: summary.trim(),
        scope: [catLabel],
        materials: ["MR-MDF", "PUR Edge-Band"],
        coverImage: coverImage.trim(),
        gallery: finalGallery,
        featured,
        translationGroup: id,
      };
      createCustomProject(newProject);
    }
    closeProjectEditor();
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={closeProjectEditor}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="my-8 w-full max-w-2xl border border-[#D4AF37]/45 bg-[#090A0D] p-6 text-[#F5F2EB] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
          <h3 className="font-editorial text-xl font-medium text-[#E8CC7D]">
            {isEdit
              ? lang === "fa"
                ? "ویرایش پروژه / محصول"
                : lang === "ar"
                  ? "تعديل المشروع"
                  : "Edit Project / Product"
              : lang === "fa"
                ? "افزودن پروژه جدید"
                : lang === "ar"
                  ? "إضافة مشروع جديد"
                  : "Add New Project"}
          </h3>
          <button
            type="button"
            onClick={closeProjectEditor}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center text-[#F5F2EB]/70 hover:text-[#E8CC7D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="space-y-1.5 sm:col-span-2">
            <span className="text-xs text-[#F5F2EB]/75">
              {lang === "fa" ? "عنوان پروژه *" : lang === "ar" ? "عنوان المشروع *" : "Project Title *"}
            </span>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="h-10 w-full border border-white/15 bg-[#121418] px-3 text-sm text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
            />
          </label>

          <label className="space-y-1.5">
            <span className="text-xs text-[#F5F2EB]/75">
              {lang === "fa" ? "دسته‌بندی" : lang === "ar" ? "الفئة" : "Category"}
            </span>
            <select
              value={categoryKey}
              onChange={(e) => setCategoryKey(e.target.value as ProjectCategoryKey)}
              className="h-10 w-full border border-white/15 bg-[#121418] px-3 text-sm text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
            >
              {CATEGORY_LIST.map((cat) => (
                <option key={cat.key} value={cat.key}>
                  {lang === "ar" ? cat.ar : lang === "fa" ? cat.fa : cat.en}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1.5">
            <span className="text-xs text-[#F5F2EB]/75">
              {lang === "fa" ? "منطقه در مسقط" : lang === "ar" ? "الموقع" : "Location"}
            </span>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="h-10 w-full border border-white/15 bg-[#121418] px-3 text-sm text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
            />
          </label>

          <label className="space-y-1.5">
            <span className="text-xs text-[#F5F2EB]/75">
              {lang === "fa" ? "تاریخ تکمیل" : lang === "ar" ? "التاريخ" : "Date"}
            </span>
            <input
              type="text"
              value={completedDate}
              onChange={(e) => setCompletedDate(e.target.value)}
              className="h-10 w-full border border-white/15 bg-[#121418] px-3 text-sm text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
            />
          </label>

          <label className="flex items-center gap-2.5 self-end pb-2 text-xs text-[#F5F2EB]/85">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="h-4 w-4 accent-[#D4AF37]"
            />
            <span>
              {lang === "fa"
                ? "نمایش در صفحه اصلی (پروژه‌های ویژه)"
                : lang === "ar"
                  ? "إظهار في الصفحة الرئيسية"
                  : "Featured on Homepage"}
            </span>
          </label>

          <label className="space-y-1.5 sm:col-span-2">
            <span className="text-xs text-[#F5F2EB]/75">
              {lang === "fa" ? "توضیحات پروژه" : lang === "ar" ? "الوصف" : "Summary / Description"}
            </span>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full resize-y border border-white/15 bg-[#121418] p-3 text-sm text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
            />
          </label>

          {/* Cover Image */}
          <div className="space-y-2 sm:col-span-2">
            <span className="text-xs text-[#F5F2EB]/75">
              {lang === "fa" ? "تصویر کاور اصلی" : lang === "ar" ? "صورة الغلاف" : "Cover Image"}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                dir="ltr"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                className="h-10 min-w-0 flex-1 border border-white/15 bg-[#121418] px-3 text-xs text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
              />
              <input
                ref={coverFileRef}
                type="file"
                accept="image/*"
                onChange={(e) => void handleCoverUpload(e)}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => coverFileRef.current?.click()}
                className="inline-flex h-10 items-center gap-1.5 border border-[#D4AF37]/50 px-3 text-xs font-medium text-[#E8CC7D] hover:bg-[#D4AF37]/15"
              >
                <ImagePlus className="h-4 w-4" />
                <span>{lang === "fa" ? "آپلود" : "Upload"}</span>
              </button>
            </div>
          </div>

          {/* Gallery Images */}
          <div className="space-y-2 sm:col-span-2">
            <span className="text-xs text-[#F5F2EB]/75">
              {lang === "fa" ? `گالری تصاویر (${gallery.length})` : `Gallery Images (${gallery.length})`}
            </span>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
              {gallery.map((imgUrl, idx) => (
                <div key={`${imgUrl.slice(0, 24)}-${idx}`} className="group relative aspect-square overflow-hidden border border-white/15 bg-[#121418]">
                  <img src={imgUrl} alt="" className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setGallery((prev) => prev.filter((_, i) => i !== idx))}
                    aria-label="Remove image"
                    className="absolute top-1 end-1 flex h-5 w-5 items-center justify-center bg-black/80 text-white hover:bg-red-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                dir="ltr"
                value={newGalleryUrl}
                onChange={(e) => setNewGalleryUrl(e.target.value)}
                placeholder="Add gallery image URL..."
                className="h-9 min-w-0 flex-1 border border-white/15 bg-[#121418] px-3 text-xs text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  if (!newGalleryUrl.trim()) return;
                  setGallery((prev) => [...prev, newGalleryUrl.trim()]);
                  setNewGalleryUrl("");
                }}
                className="h-9 border border-white/20 px-3 text-xs text-[#F5F2EB] hover:border-[#E8CC7D]"
              >
                + URL
              </button>
              <input
                ref={galleryFileRef}
                type="file"
                accept="image/*"
                onChange={(e) => void handleGalleryUpload(e)}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => galleryFileRef.current?.click()}
                className="inline-flex h-9 items-center gap-1 border border-[#D4AF37]/50 px-3 text-xs text-[#E8CC7D] hover:bg-[#D4AF37]/15"
              >
                <ImagePlus className="h-3.5 w-3.5" />
                <span>{lang === "fa" ? "افزودن عکس" : "Add Photo"}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div>
            {isEdit && projectEditor.project && (
              <button
                type="button"
                onClick={() => {
                  deleteProject(projectEditor.project!.id, Boolean(isCustom));
                  closeProjectEditor();
                }}
                className="inline-flex h-10 items-center gap-1.5 border border-red-500/40 px-3 text-xs text-red-400 hover:bg-red-500/10"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>{lang === "fa" ? "حذف پروژه" : lang === "ar" ? "حذف المشروع" : "Delete"}</span>
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={closeProjectEditor}
              className="h-10 border border-white/15 px-4 text-xs text-[#F5F2EB]/75 hover:text-[#F5F2EB]"
            >
              {lang === "fa" ? "انصراف" : lang === "ar" ? "إلغاء" : "Cancel"}
            </button>
            <button
              type="submit"
              className="inline-flex h-10 items-center gap-1.5 bg-[#D4AF37] px-6 text-xs font-semibold text-[#090A0D] hover:bg-[#E8CC7D]"
            >
              <Check className="h-4 w-4" />
              <span>{lang === "fa" ? "ذخیره پروژه" : lang === "ar" ? "حفظ المشروع" : "Save Project"}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

function AdminDashboardDrawer() {
  const {
    dashboardOpen,
    setDashboardOpen,
    adminMode,
    setAdminMode,
    data,
    counts,
    applyProjectOverrides,
    openProjectEditor,
    resetText,
    resetImage,
    restoreProject,
    saveContactOverride,
    exportJson,
    importJson,
    resetAll,
    notify,
  } = useCms();
  const { lang } = useI18n();
  const [tab, setTab] = useState<"overview" | "projects" | "overrides" | "contact">("overview");
  const [confirmReset, setConfirmReset] = useState(false);

  const [phoneInput, setPhoneInput] = useState(data.contact.phoneDisplay || BRAND.phoneDisplay);
  const [emailInput, setEmailInput] = useState(data.contact.email || BRAND.email);
  const [igInput, setIgInput] = useState(data.contact.instagramHandle || BRAND.instagramHandle);
  const importRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setPhoneInput(data.contact.phoneDisplay || BRAND.phoneDisplay);
    setEmailInput(data.contact.email || BRAND.email);
    setIgInput(data.contact.instagramHandle || BRAND.instagramHandle);
  }, [data.contact]);

  if (!dashboardOpen) return null;

  const projects = applyProjectOverrides(getProjectsByLang(lang), lang);

  const handleExport = () => {
    const json = exportJson();
    const blob = new Blob([json], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ODA-Site-Content-Backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    notify("success", lang === "fa" ? "فایل پشتیبان JSON دانلود شد." : "JSON backup downloaded.");
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importJson(String(reader.result || ""));
      if (!result.ok) {
        notify("error", result.error || "Invalid backup file.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div
      className="fixed inset-0 z-[65] flex justify-end bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={() => setDashboardOpen(false)}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col border-s border-[#D4AF37]/35 bg-[#090A0D] text-[#F5F2EB] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[#E8CC7D]" />
            <div>
              <h2 className="font-editorial text-lg font-medium text-[#F5F2EB]">
                {lang === "fa" ? "پنل مدیریت محتوا" : lang === "ar" ? "لوحة إدارة المحتوى" : "Admin Content Panel"}
              </h2>
              <p className="text-[11px] text-[#E8CC7D]/80">
                {lang === "fa"
                  ? "ذخیره محلی در مرورگر + خروجی پشتیبان JSON"
                  : "Saved locally in browser + JSON backup"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDashboardOpen(false)}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center text-[#F5F2EB]/70 hover:text-[#E8CC7D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-4 border-b border-white/10 bg-[#121418] text-[11px] font-medium">
          {(
            [
              { id: "overview", label: lang === "fa" ? "خلاصه" : "Overview" },
              { id: "projects", label: lang === "fa" ? "پروژه‌ها" : "Projects" },
              { id: "overrides", label: lang === "fa" ? "تغییرات" : "Changes" },
              { id: "contact", label: lang === "fa" ? "تماس" : "Contact" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`border-b-2 py-3 transition-colors ${
                tab === item.id
                  ? "border-[#D4AF37] text-[#E8CC7D]"
                  : "border-transparent text-[#F5F2EB]/60 hover:text-[#F5F2EB]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {tab === "overview" && (
            <div className="space-y-5">
              <div className="border border-[#D4AF37]/35 bg-[#121418] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#F5F2EB]">
                    {lang === "fa" ? "حالت ویرایش مستقیم روی سایت" : "Inline Visual Edit Mode"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setAdminMode(!adminMode)}
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                      adminMode
                        ? "bg-[#D4AF37] text-[#090A0D]"
                        : "border border-white/20 text-[#F5F2EB]/80"
                    }`}
                  >
                    {adminMode ? (lang === "fa" ? "فعال" : "ON") : lang === "fa" ? "خاموش" : "OFF"}
                  </button>
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-[#F5F2EB]/65">
                  {lang === "fa"
                    ? "وقتی این حالت فعال است، روی هر تصویر، کارت پروژه یا متن کلیک کنید و مستقیماً ویرایش و ذخیره کنید. میانبر: Ctrl + Shift + A"
                    : "While active, click the gold edit badge on any image, project card, or text to edit and save immediately. Shortcut: Ctrl+Shift+A"}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="border border-white/10 bg-[#121418] p-3">
                  <p className="font-editorial text-2xl font-semibold text-[#E8CC7D] tabular-nums">
                    {counts.texts}
                  </p>
                  <p className="text-[11px] text-[#F5F2EB]/65">{lang === "fa" ? "متن ویرایش‌شده" : "Texts"}</p>
                </div>
                <div className="border border-white/10 bg-[#121418] p-3">
                  <p className="font-editorial text-2xl font-semibold text-[#E8CC7D] tabular-nums">
                    {counts.images}
                  </p>
                  <p className="text-[11px] text-[#F5F2EB]/65">{lang === "fa" ? "تصویر جایگزین" : "Images"}</p>
                </div>
                <div className="border border-white/10 bg-[#121418] p-3">
                  <p className="font-editorial text-2xl font-semibold text-[#E8CC7D] tabular-nums">
                    {counts.projects}
                  </p>
                  <p className="text-[11px] text-[#F5F2EB]/65">{lang === "fa" ? "تغییر پروژه" : "Projects"}</p>
                </div>
              </div>

              <div className="space-y-2.5 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={handleExport}
                  className="flex h-11 w-full items-center justify-center gap-2 bg-[#D4AF37] text-xs font-semibold text-[#090A0D] hover:bg-[#E8CC7D]"
                >
                  <Download className="h-4 w-4" />
                  <span>{lang === "fa" ? "دانلود فایل پشتیبان (JSON)" : "Export Backup (JSON)"}</span>
                </button>
                <input
                  ref={importRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImport}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => importRef.current?.click()}
                  className="flex h-11 w-full items-center justify-center gap-2 border border-white/20 text-xs font-medium text-[#F5F2EB] hover:border-[#E8CC7D] hover:text-[#E8CC7D]"
                >
                  <Upload className="h-4 w-4" />
                  <span>{lang === "fa" ? "بارگذاری پشتیبان (JSON)" : "Import Backup (JSON)"}</span>
                </button>
              </div>

              <div className="border-t border-white/10 pt-4">
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="flex h-10 w-full items-center justify-center gap-2 border border-red-500/40 text-xs text-red-400 hover:bg-red-500/10"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{lang === "fa" ? "بازگردانی کل سایت به حالت پیش‌فرض" : "Reset All Changes"}</span>
                  </button>
                ) : (
                  <div className="space-y-2 border border-red-500/50 bg-red-950/30 p-3 text-center">
                    <p className="text-xs text-red-200">
                      {lang === "fa" ? "آیا مطمئن هستید همه تغییرات پاک شوند؟" : "Confirm resetting all saved edits?"}
                    </p>
                    <div className="flex justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          resetAll();
                          setConfirmReset(false);
                        }}
                        className="bg-red-600 px-4 py-1.5 text-xs font-semibold text-white"
                      >
                        {lang === "fa" ? "بله، پاک کن" : "Yes, reset"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="border border-white/20 px-4 py-1.5 text-xs text-[#F5F2EB]"
                      >
                        {lang === "fa" ? "انصراف" : "Cancel"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === "projects" && (
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => openProjectEditor({ mode: "create" })}
                className="flex h-10 w-full items-center justify-center gap-2 bg-[#D4AF37] text-xs font-semibold text-[#090A0D] hover:bg-[#E8CC7D]"
              >
                <Plus className="h-4 w-4" />
                <span>{lang === "fa" ? "افزودن پروژه جدید" : "Add New Project"}</span>
              </button>

              <div className="space-y-2">
                {projects.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-3 border border-white/10 bg-[#121418] p-2.5"
                  >
                    <img
                      src={p.coverImage}
                      alt=""
                      className="h-12 w-14 shrink-0 object-cover border border-white/10"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-[#F5F2EB]">{p.title}</p>
                      <p className="truncate text-[11px] text-[#E8CC7D]/75">{p.location}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openProjectEditor({ mode: "edit", project: p })}
                      className="shrink-0 border border-[#D4AF37]/50 px-2.5 py-1 text-[11px] text-[#E8CC7D] hover:bg-[#D4AF37] hover:text-[#090A0D]"
                    >
                      {lang === "fa" ? "ویرایش" : "Edit"}
                    </button>
                  </div>
                ))}
              </div>

              {data.deletedProjectIds.length > 0 && (
                <div className="border-t border-white/10 pt-3">
                  <p className="mb-2 text-[11px] text-[#F5F2EB]/60">
                    {lang === "fa" ? "پروژه‌های مخفی‌شده:" : "Hidden projects:"}
                  </p>
                  {data.deletedProjectIds.map((id) => (
                    <div key={id} className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="truncate text-[#F5F2EB]/65">{id}</span>
                      <button
                        type="button"
                        onClick={() => restoreProject(id)}
                        className="text-[#E8CC7D] hover:underline"
                      >
                        {lang === "fa" ? "بازگردانی" : "Restore"}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "overrides" && (
            <div className="space-y-4">
              {counts.texts === 0 && counts.images === 0 ? (
                <p className="text-xs text-[#F5F2EB]/60">
                  {lang === "fa"
                    ? "هنوز متن یا تصویری تغییر داده نشده است."
                    : "No text or image overrides saved yet."}
                </p>
              ) : (
                <>
                  {Object.entries(data.texts).map(([k, v]) => (
                    <div key={k} className="border border-white/10 bg-[#121418] p-3 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-mono text-[10px] text-[#E8CC7D]">{k}</span>
                        <button
                          type="button"
                          onClick={() => resetText(k)}
                          className="text-[11px] text-red-400 hover:underline"
                        >
                          {lang === "fa" ? "حذف" : "Revert"}
                        </button>
                      </div>
                      <p className="mt-1 line-clamp-2 text-[#F5F2EB]/80">{v}</p>
                    </div>
                  ))}
                  {Object.entries(data.images).map(([k, v]) => (
                    <div key={k} className="flex items-center gap-3 border border-white/10 bg-[#121418] p-2.5">
                      <img src={v} alt="" className="h-10 w-12 shrink-0 object-cover" />
                      <span className="min-w-0 flex-1 truncate font-mono text-[10px] text-[#E8CC7D]">
                        {k}
                      </span>
                      <button
                        type="button"
                        onClick={() => resetImage(k)}
                        className="text-[11px] text-red-400 hover:underline"
                      >
                        {lang === "fa" ? "حذف" : "Revert"}
                      </button>
                    </div>
                  ))}
                </>
              )}
            </div>
          )}

          {tab === "contact" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                saveContactOverride({
                  phoneDisplay: phoneInput.trim(),
                  email: emailInput.trim(),
                  instagramHandle: igInput.trim(),
                });
              }}
              className="space-y-4"
            >
              <label className="block space-y-1.5">
                <span className="text-xs text-[#F5F2EB]/75">WhatsApp / Phone</span>
                <input
                  type="text"
                  dir="ltr"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  className="h-10 w-full border border-white/15 bg-[#121418] px-3 text-sm text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs text-[#F5F2EB]/75">Email</span>
                <input
                  type="email"
                  dir="ltr"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="h-10 w-full border border-white/15 bg-[#121418] px-3 text-sm text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs text-[#F5F2EB]/75">Instagram</span>
                <input
                  type="text"
                  dir="ltr"
                  value={igInput}
                  onChange={(e) => setIgInput(e.target.value)}
                  className="h-10 w-full border border-white/15 bg-[#121418] px-3 text-sm text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
                />
              </label>
              <button
                type="submit"
                className="flex h-10 w-full items-center justify-center gap-2 bg-[#D4AF37] text-xs font-semibold text-[#090A0D] hover:bg-[#E8CC7D]"
              >
                <Check className="h-4 w-4" />
                <span>{lang === "fa" ? "ذخیره اطلاعات تماس" : "Save Contact Info"}</span>
              </button>
            </form>
          )}
        </div>
      </aside>
    </div>
  );
}

export function AdminOverlays() {
  const { adminMode, setAdminMode, setDashboardOpen, openProjectEditor, counts, toast } = useCms();
  const { lang } = useI18n();

  return (
    <>
      {/* Sleek Floating Admin Mode Bar */}
      {adminMode && (
        <div className="fixed inset-x-0 top-[76px] z-40 flex justify-center px-4 sm:top-[86px]">
          <div className="flex flex-wrap items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#090A0D]/92 px-3.5 py-1.5 text-xs text-[#F5F2EB] shadow-[0_14px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#E8CC7D]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {lang === "fa"
                  ? "حالت ادمین فعال"
                  : lang === "ar"
                    ? "وضع الإدارة نشط"
                    : "Admin Mode"}
              </span>
            </span>

            <span className="hidden text-white/25 sm:inline">|</span>
            <span className="hidden tabular-nums text-[#F5F2EB]/65 sm:inline">
              {counts.total}{" "}
              {lang === "fa" ? "تغییر ذخیره‌شده" : lang === "ar" ? "تعديل" : "saved edits"}
            </span>

            <button
              type="button"
              onClick={() => openProjectEditor({ mode: "create" })}
              className="inline-flex h-7 items-center gap-1 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-3 font-medium text-[#E8CC7D] hover:bg-[#D4AF37] hover:text-[#090A0D]"
            >
              <Plus className="h-3 w-3" />
              <span>{lang === "fa" ? "پروژه جدید" : "New Project"}</span>
            </button>

            <button
              type="button"
              onClick={() => setDashboardOpen(true)}
              className="inline-flex h-7 items-center gap-1 rounded-full border border-white/15 px-3 font-medium text-[#F5F2EB] hover:border-[#E8CC7D] hover:text-[#E8CC7D]"
            >
              <LayoutDashboard className="h-3 w-3" />
              <span>{lang === "fa" ? "پنل مدیریت" : "Panel"}</span>
            </button>

            <button
              type="button"
              onClick={() => setAdminMode(false)}
              className="inline-flex h-7 items-center gap-1 rounded-full bg-white/10 px-3 font-medium text-[#F5F2EB]/85 hover:bg-white/20"
            >
              <X className="h-3 w-3" />
              <span>{lang === "fa" ? "خروج" : "Exit"}</span>
            </button>
          </div>
        </div>
      )}

      {/* Editor Modals & Dashboard Drawer */}
      <ImageEditorModal />
      <TextEditorModal />
      <ProjectEditorModal />
      <AdminDashboardDrawer />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-20 left-1/2 z-[80] -translate-x-1/2 rounded-full border px-5 py-2.5 text-xs font-medium shadow-2xl backdrop-blur-xl ${
            toast.kind === "success"
              ? "border-[#D4AF37]/60 bg-[#090A0D]/92 text-[#E8CC7D]"
              : "border-red-500/60 bg-[#1F0A0A]/92 text-red-200"
          }`}
        >
          {toast.message}
        </div>
      )}
    </>
  );
}
