import {
  Compass,
  RotateCcw,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { WhatsAppLogo } from "../components/BrandIcons";
import { MaterialStudioCanvas } from "../components/MaterialStudioCanvas";
import {
  ACCENT_MATERIALS,
  COUNTERTOP_MATERIALS,
  DEFAULT_STUDIO_SELECTION,
  DOOR_FINISHES,
  HARDWARE_FINISHES,
  STUDIO_COPY,
  STUDIO_MODELS,
  buildStudioWhatsAppUrl,
  findModelMeta,
  findSwatch,
  type MaterialSwatch,
  type StudioModelId,
  type StudioSelection,
  type SwatchCategory,
} from "../data/studioCatalog";
import { useI18n } from "../lib/i18n";
import { useRouter } from "../lib/router";

function parseStudioModel(raw: string | null): StudioModelId | null {
  if (raw === "closet" || raw === "kitchen" || raw === "tv-wall") return raw;
  return null;
}

function swatchPreviewStyle(swatch: MaterialSwatch, doorSwatch: MaterialSwatch): string {
  if (swatch.id === "matching") {
    return doorSwatch.kind === "wood"
      ? `linear-gradient(125deg, ${doorSwatch.secondaryHex ?? doorSwatch.hex} 0%, ${doorSwatch.hex} 48%, ${doorSwatch.veinHex ?? doorSwatch.hex} 72%, ${doorSwatch.secondaryHex ?? doorSwatch.hex} 100%)`
      : doorSwatch.hex;
  }
  if (swatch.kind === "wood") {
    return `repeating-linear-gradient(92deg, ${swatch.secondaryHex ?? swatch.hex} 0px, ${swatch.hex} 5px, ${swatch.veinHex ?? swatch.hex} 8px, ${swatch.hex} 13px)`;
  }
  if (swatch.kind === "marble") {
    return `linear-gradient(132deg, ${swatch.hex} 0%, ${swatch.hex} 34%, ${swatch.secondaryHex ?? swatch.hex} 42%, ${swatch.hex} 50%, ${swatch.veinHex ?? swatch.hex} 62%, ${swatch.hex} 74%, ${swatch.secondaryHex ?? swatch.hex} 84%, ${swatch.hex} 100%)`;
  }
  if (swatch.kind === "travertine") {
    return `repeating-linear-gradient(180deg, ${swatch.hex} 0px, ${swatch.veinHex ?? swatch.hex} 3px, ${swatch.secondaryHex ?? swatch.hex} 6px, ${swatch.hex} 11px)`;
  }
  if (swatch.kind === "metal") {
    return `linear-gradient(135deg, ${swatch.secondaryHex ?? swatch.hex} 0%, ${swatch.hex} 50%, ${swatch.secondaryHex ?? swatch.hex} 100%)`;
  }
  if (swatch.kind === "gloss") {
    return `linear-gradient(135deg, #ffffff 0%, ${swatch.hex} 48%, #d9d6cf 100%)`;
  }
  return swatch.hex;
}

export function StudioPage() {
  const { lang } = useI18n();
  const { search } = useRouter();
  const copy = STUDIO_COPY[lang];

  const [selection, setSelection] = useState<StudioSelection>(() => {
    const requested =
      typeof window !== "undefined"
        ? parseStudioModel(new URLSearchParams(search).get("model"))
        : null;
    return requested
      ? { ...DEFAULT_STUDIO_SELECTION, model: requested }
      : DEFAULT_STUDIO_SELECTION;
  });
  const [activeTab, setActiveTab] = useState<SwatchCategory>("door");
  const [resetSignal, setResetSignal] = useState(0);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const requested = parseStudioModel(new URLSearchParams(search).get("model"));
    if (!requested) return;
    setSelection((prev) => (prev.model === requested ? prev : { ...prev, model: requested }));
    if (!findModelMeta(requested).usesCountertop) {
      setActiveTab((tab) => (tab === "countertop" ? "door" : tab));
    }
  }, [search]);

  const activeModel = useMemo(() => findModelMeta(selection.model), [selection.model]);
  const activeDoor = useMemo(() => findSwatch(DOOR_FINISHES, selection.doorId), [selection.doorId]);
  const activeAccent = useMemo(
    () => findSwatch(ACCENT_MATERIALS, selection.accentId),
    [selection.accentId]
  );
  const activeHardware = useMemo(
    () => findSwatch(HARDWARE_FINISHES, selection.hardwareId),
    [selection.hardwareId]
  );
  const activeCountertop = useMemo(
    () => findSwatch(COUNTERTOP_MATERIALS, selection.countertopId),
    [selection.countertopId]
  );

  const whatsappUrl = useMemo(
    () => buildStudioWhatsAppUrl(selection, lang),
    [selection, lang]
  );

  // Ensure Countertop tab falls back gracefully when switching to Closet
  const handleModelChange = (model: StudioModelId) => {
    setSelection((prev) => ({ ...prev, model }));
    const nextMeta = findModelMeta(model);
    if (!nextMeta.usesCountertop && activeTab === "countertop") {
      setActiveTab("door");
    }
  };

  const tabs: { key: SwatchCategory; label: string }[] = useMemo(() => {
    const list: { key: SwatchCategory; label: string }[] = [
      { key: "door", label: copy.tabs.door },
      { key: "accent", label: copy.tabs.accent },
      { key: "hardware", label: copy.tabs.hardware },
    ];
    if (activeModel.usesCountertop) {
      list.push({ key: "countertop", label: copy.tabs.countertop });
    }
    return list;
  }, [activeModel.usesCountertop, copy.tabs]);

  const currentSwatches = useMemo(() => {
    if (activeTab === "accent") return ACCENT_MATERIALS;
    if (activeTab === "hardware") return HARDWARE_FINISHES;
    if (activeTab === "countertop") return COUNTERTOP_MATERIALS;
    return DOOR_FINISHES;
  }, [activeTab]);

  const activeSwatchId =
    activeTab === "accent"
      ? selection.accentId
      : activeTab === "hardware"
        ? selection.hardwareId
        : activeTab === "countertop"
          ? selection.countertopId
          : selection.doorId;

  const handleSelectSwatch = (swatch: MaterialSwatch) => {
    setSelection((prev) => {
      if (swatch.category === "door") return { ...prev, doorId: swatch.id };
      if (swatch.category === "accent") return { ...prev, accentId: swatch.id };
      if (swatch.category === "hardware") return { ...prev, hardwareId: swatch.id };
      return { ...prev, countertopId: swatch.id };
    });
  };

  const resolvedAccentLabel =
    activeAccent.id === "matching"
      ? `${activeAccent.name[lang]} · ${activeDoor.name[lang]}`
      : activeAccent.name[lang];

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F8F6F2] pt-24 sm:pt-[104px]">
      {/* Studio Top Bar (Model Switcher & Reset — sits ABOVE the 3D view so nothing overlaps) */}
      <div className="border-b border-white/10 bg-[#0B0D10]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div>
            <p className="text-[10px] font-semibold text-[#E4C77C] ltr:uppercase ltr:tracking-[0.2em]">
              {copy.pageKicker}
            </p>
            <h1 className="font-editorial text-xl font-medium leading-tight text-[#F8F6F2] sm:text-2xl">
              {copy.pageTitle}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              className="flex items-center border border-white/12 bg-[#14171D] p-1"
              role="tablist"
              aria-label={copy.modelLabel}
            >
              {STUDIO_MODELS.map((model) => {
                const selected = model.id === selection.model;
                return (
                  <button
                    key={model.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleModelChange(model.id)}
                    className={`whitespace-nowrap px-3 py-1.5 text-xs font-medium transition-colors duration-200 sm:px-4 ${
                      selected
                        ? "bg-[#C8A24A] text-[#0B0D10]"
                        : "text-[#F8F6F2]/75 hover:text-[#E4C77C]"
                    }`}
                  >
                    {model.shortLabel[lang]}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setResetSignal((n) => n + 1)}
              title={copy.resetCamera}
              aria-label={copy.resetCamera}
              className="inline-flex h-10 w-10 items-center justify-center border border-white/12 bg-[#14171D] text-[#F8F6F2]/80 transition-colors duration-200 hover:border-[#C8A24A] hover:text-[#E4C77C]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Unobstructed Interactive 3D Stage */}
      <section className="relative h-[48vh] min-h-[310px] max-h-[580px] w-full overflow-hidden bg-[#111419] sm:h-[58vh]">
        {webglUnavailable ? (
          <div className="flex h-full w-full items-center justify-center bg-[#111419] px-6 text-center">
            <div className="max-w-md border border-[#C8A24A]/35 bg-[#14171D] p-8">
              <h2 className="font-editorial text-2xl font-medium text-[#F8F6F2]">
                {copy.webglFallbackTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F8F6F2]/70">
                {copy.webglFallbackDesc}
              </p>
            </div>
          </div>
        ) : (
          <MaterialStudioCanvas
            selection={selection}
            resetSignal={resetSignal}
            onWebGLUnavailable={() => setWebglUnavailable(true)}
          />
        )}
      </section>

      {/* Controls Panel Placed Below the 3D View (Zero Overlap, Wrapped Swatches, No Scrollbar) */}
      <section className="border-y border-white/10 bg-[#0F1218]">
        <div className="mx-auto max-w-6xl">
          {/* Top Row: Category Tabs + Hint + Quick WhatsApp */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist">
              {tabs.map((tab) => {
                const isCurrent = tab.key === activeTab;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    onClick={() => setActiveTab(tab.key)}
                    className={`whitespace-nowrap border px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
                      isCurrent
                        ? "border-[#C8A24A] bg-[#C8A24A]/15 text-[#E4C77C]"
                        : "border-transparent text-[#F8F6F2]/70 hover:text-[#F8F6F2]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="hidden items-center gap-1.5 text-[11px] text-[#F8F6F2]/55 lg:inline-flex">
                <Compass className="h-3.5 w-3.5 text-[#C8A24A]/80" aria-hidden="true" />
                <span>{copy.dragHint.split(" · ").slice(0, 2).join(" · ")}</span>
              </span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 shrink-0 items-center gap-1.5 bg-[#C8A24A] px-3.5 text-xs font-semibold text-[#0B0D10] transition-colors duration-200 hover:bg-[#E4C77C]"
              >
                <WhatsAppLogo className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{copy.whatsappCta}</span>
                <span className="sm:hidden">WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Wrapped Swatch Grid (All finishes visible, zero horizontal scrollbar) */}
          <div className="grid grid-cols-2 gap-2.5 px-4 py-4 sm:grid-cols-3 sm:px-6 lg:grid-cols-4">
            {currentSwatches.map((swatch) => {
              const isSelected = swatch.id === activeSwatchId;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  onClick={() => handleSelectSwatch(swatch)}
                  aria-pressed={isSelected}
                  className={`group flex min-w-0 items-center gap-2.5 border px-3 py-2.5 text-start transition-all duration-200 ${
                    isSelected
                      ? "border-[#E4C77C] bg-[#1A1F29] shadow-[0_0_0_1px_rgba(228,199,124,0.3)]"
                      : "border-white/10 bg-[#141820] hover:border-white/30 hover:bg-[#191E28]"
                  }`}
                >
                  <span
                    className={`h-8 w-8 shrink-0 border ${
                      isSelected ? "border-[#E4C77C]" : "border-white/20"
                    }`}
                    style={{
                      background: swatchPreviewStyle(swatch, activeDoor),
                    }}
                    aria-hidden="true"
                  />
                  <span className="min-w-0">
                    <span className="block text-xs font-medium leading-snug text-[#F8F6F2]">
                      {swatch.name[lang]}
                    </span>
                    <span className="block text-[10px] leading-snug text-[#E4C77C]/80">
                      {swatch.finishBadge[lang]}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Material Specification Summary Card (Warm Ivory Contrast Section) */}
      <section className="bg-[#F8F6F2] py-16 text-[#0B0D10] sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Editorial Overview */}
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold text-[#9A7A2E] ltr:uppercase ltr:tracking-[0.2em]">
                {copy.summaryKicker}
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-medium text-[#0B0D10] sm:text-4xl">
                {copy.summaryTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#0B0D10]/70 sm:text-base">
                {copy.pageSubtitle}
              </p>

              <div className="mt-6 border-s-2 border-[#C8A24A] ps-4">
                <p className="text-xs font-semibold text-[#9A7A2E]">{activeModel.label[lang]}</p>
                <p className="mt-1 text-sm text-[#0B0D10]/75">{activeModel.description[lang]}</p>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lux-btn-gold mt-8 inline-flex h-12 w-full items-center justify-center gap-2.5 bg-[#0B0D10] px-7 text-sm font-semibold text-[#E4C77C] transition-colors duration-300 hover:bg-[#1C2029] sm:w-auto"
              >
                <WhatsAppLogo className="h-4 w-4 text-[#25D366]" />
                <span>{copy.whatsappCta}</span>
              </a>
            </div>

            {/* Specification Sheet Card */}
            <div className="border border-[#0B0D10]/12 bg-white p-6 shadow-[0_14px_40px_rgba(11,13,16,0.06)] sm:p-8 lg:col-span-7">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="border-b border-[#0B0D10]/10 pb-4">
                  <p className="text-[11px] font-semibold text-[#9A7A2E] ltr:uppercase ltr:tracking-[0.14em]">
                    {copy.specModel}
                  </p>
                  <p className="font-editorial mt-1.5 text-xl font-medium text-[#0B0D10]">
                    {activeModel.label[lang]}
                  </p>
                  <p className="mt-1 text-xs tabular-nums text-[#0B0D10]/60">
                    {copy.specDimensions}: {activeModel.dimensions[lang]}
                  </p>
                </div>

                <div className="border-b border-[#0B0D10]/10 pb-4">
                  <p className="text-[11px] font-semibold text-[#9A7A2E] ltr:uppercase ltr:tracking-[0.14em]">
                    {copy.specDoor}
                  </p>
                  <div className="mt-2 flex items-center gap-3">
                    <span
                      className="h-10 w-10 shrink-0 border border-[#0B0D10]/15"
                      style={{ background: swatchPreviewStyle(activeDoor, activeDoor) }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0B0D10]">
                        {activeDoor.name[lang]}
                      </p>
                      <p className="text-xs text-[#0B0D10]/60">{activeDoor.finishBadge[lang]}</p>
                    </div>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#0B0D10]/65">
                    {activeDoor.note[lang]}
                  </p>
                </div>

                <div className="border-b border-[#0B0D10]/10 pb-4 sm:border-b-0 sm:pb-0">
                  <p className="text-[11px] font-semibold text-[#9A7A2E] ltr:uppercase ltr:tracking-[0.14em]">
                    {copy.specAccent}
                  </p>
                  <div className="mt-2 flex items-center gap-3">
                    <span
                      className="h-10 w-10 shrink-0 border border-[#0B0D10]/15"
                      style={{ background: swatchPreviewStyle(activeAccent, activeDoor) }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0B0D10]">
                        {resolvedAccentLabel}
                      </p>
                      <p className="text-xs text-[#0B0D10]/60">{activeAccent.finishBadge[lang]}</p>
                    </div>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#0B0D10]/65">
                    {activeAccent.note[lang]}
                  </p>
                </div>

                <div className="border-b border-[#0B0D10]/10 pb-4 sm:border-b-0 sm:pb-0">
                  <p className="text-[11px] font-semibold text-[#9A7A2E] ltr:uppercase ltr:tracking-[0.14em]">
                    {copy.specHardware}
                  </p>
                  <div className="mt-2 flex items-center gap-3">
                    <span
                      className="h-10 w-10 shrink-0 border border-[#0B0D10]/15"
                      style={{ background: swatchPreviewStyle(activeHardware, activeDoor) }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0B0D10]">
                        {activeHardware.name[lang]}
                      </p>
                      <p className="text-xs text-[#0B0D10]/60">{activeHardware.finishBadge[lang]}</p>
                    </div>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#0B0D10]/65">
                    {activeHardware.note[lang]}
                  </p>
                </div>

                <div className="border-t border-[#0B0D10]/10 pt-4 sm:col-span-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[11px] font-semibold text-[#9A7A2E] ltr:uppercase ltr:tracking-[0.14em]">
                      {copy.specCountertop}
                    </p>
                    <span className="text-[11px] text-[#0B0D10]/55">
                      {activeModel.usesCountertop
                        ? copy.countertopKitchenNote
                        : copy.notApplicableNote}
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center gap-3">
                    <span
                      className={`h-10 w-10 shrink-0 border border-[#0B0D10]/15 ${
                        activeModel.usesCountertop ? "" : "opacity-45"
                      }`}
                      style={{ background: swatchPreviewStyle(activeCountertop, activeDoor) }}
                      aria-hidden="true"
                    />
                    <div>
                      <p
                        className={`text-sm font-semibold ${
                          activeModel.usesCountertop ? "text-[#0B0D10]" : "text-[#0B0D10]/50"
                        }`}
                      >
                        {activeCountertop.name[lang]}
                      </p>
                      <p className="text-xs text-[#0B0D10]/60">
                        {activeCountertop.finishBadge[lang]} · {activeCountertop.note[lang]}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
