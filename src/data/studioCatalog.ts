import { buildWhatsAppUrl } from "../config";
import type { Language } from "../types";

export type StudioModelId = "closet" | "kitchen" | "tv-wall";

export type SwatchCategory = "door" | "accent" | "hardware" | "countertop";

export type MaterialKind = "matte" | "gloss" | "wood" | "metal" | "marble" | "travertine" | "matching";

export interface LocalizedText {
  en: string;
  ar: string;
  fa: string;
}

export interface StudioModelMeta {
  id: StudioModelId;
  label: LocalizedText;
  shortLabel: LocalizedText;
  dimensions: LocalizedText;
  description: LocalizedText;
  usesCountertop: boolean;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
}

export interface MaterialSwatch {
  id: string;
  category: SwatchCategory;
  kind: MaterialKind;
  name: LocalizedText;
  finishBadge: LocalizedText;
  note: LocalizedText;
  /** Primary preview / procedural albedo base color */
  hex: string;
  /** Secondary grain / vein color for procedural Canvas textures */
  secondaryHex?: string;
  /** Accent vein or warm highlight color for procedural Canvas textures */
  veinHex?: string;
  roughness: number;
  metalness: number;
  clearcoat?: number;
  clearcoatRoughness?: number;
  /** Optional real catalog texture URL (seamless tile) to override procedural generation later */
  textureUrl?: string;
}

export interface StudioSelection {
  model: StudioModelId;
  doorId: string;
  accentId: string;
  hardwareId: string;
  countertopId: string;
}

export const DEFAULT_STUDIO_SELECTION: StudioSelection = {
  model: "closet",
  doorId: "matte-cashmere",
  accentId: "accent-dark-walnut",
  hardwareId: "hw-champagne-gold",
  countertopId: "stone-calacatta",
};

export const STUDIO_MODELS: StudioModelMeta[] = [
  {
    id: "closet",
    label: {
      en: "Closet / Wardrobe Unit",
      ar: "خزانة ملابس / كلوزِت",
      fa: "کمد و کلوزت اختصاصی",
    },
    shortLabel: {
      en: "Closet",
      ar: "خزانة",
      fa: "کلوزت",
    },
    dimensions: {
      en: "320 × 260 × 62 cm",
      ar: "320 × 260 × 62 سم",
      fa: "۳۲۰ × ۲۶۰ × ۶۲ سانتی‌متر",
    },
    description: {
      en: "Tall hinged wardrobe doors, illuminated boutique niche with brushed rail, and three soft-close drawers.",
      ar: "أبواب خزانة طويلة بمفصلات ناعمة، وتجويف مضاء للعرض مع علاقة ملابس، وثلاثة أدراج سفلية.",
      fa: "درب‌های قدی آرام‌بند، شلف‌های نورپردازی‌شده مرکزی با رگال لباس و سه کشوی پایینی.",
    },
    usesCountertop: false,
    cameraPos: [3.2, 2.05, 4.9],
    cameraTarget: [0, 1.28, 0],
  },
  {
    id: "kitchen",
    label: {
      en: "Modern Kitchen Cabinets",
      ar: "خزائن مطبخ حديث",
      fa: "کابینت آشپزخانه مدرن",
    },
    shortLabel: {
      en: "Kitchen",
      ar: "مطبخ",
      fa: "آشپزخانه",
    },
    dimensions: {
      en: "360 × 248 × 65 cm",
      ar: "360 × 248 × 65 سم",
      fa: "۳۶۰ × ۲۴۸ × ۶۵ سانتی‌متر",
    },
    description: {
      en: "Base and upper cabinetry, beveled stone countertop and backsplash, undermount sink, and tall oven tower.",
      ar: "خزائن سفلية وعلوية، وسطح عمل وواجهة جدارية من الحجر، وحوض غسيل مدمج، ووحدة فرن طولية.",
      fa: "کابینت‌های زمینی و دیواری، صفحه و بین‌کابینتی سنگی، سینک توکار و ستون فر و پنتری.",
    },
    usesCountertop: true,
    cameraPos: [3.65, 2.15, 5.2],
    cameraTarget: [0.05, 1.2, 0],
  },
  {
    id: "tv-wall",
    label: {
      en: "TV Wall & Console Unit",
      ar: "جدار تلفاز ووحدة كونسول",
      fa: "تی‌وی وال و کنسول",
    },
    shortLabel: {
      en: "TV Wall",
      ar: "جدار تلفاز",
      fa: "تی‌وی وال",
    },
    dimensions: {
      en: "340 × 245 × 46 cm",
      ar: "340 × 245 × 46 سم",
      fa: "۳۴۰ × ۲۴۵ × ۴۶ سانتی‌متر",
    },
    description: {
      en: "Floating three-drawer media console, floor-to-ceiling slatted accent wall, backlit screen, and display niche.",
      ar: "وحدة كونسول عائمة بثلاثة أدراج، وجدار شرائح خشبية ممتد، وشاشة بإضاءة خلفية، ورفوف عرض مضاءة.",
      fa: "کنسول شناور سه‌کشو، پنل اسلت چوبی کف تا سقف، نمایشگر با نور مخفی و شلف نمایش نورپردازی‌شده.",
    },
    usesCountertop: true,
    cameraPos: [3.35, 1.85, 4.95],
    cameraTarget: [0, 1.2, 0],
  },
];

export const DOOR_FINISHES: MaterialSwatch[] = [
  {
    id: "matte-cashmere",
    category: "door",
    kind: "matte",
    name: { en: "Matte Cashmere", ar: "كشمير مطفي", fa: "کشمیر مات" },
    finishBadge: { en: "Matte MDF", ar: "MDF مطفي", fa: "MDF مات" },
    note: {
      en: "Soft anti-fingerprint velvet lacquer in warm cashmere.",
      ar: "طلاء مخملي مطفي مقاوم لبصمات الأصابع بلون الكشمير الدافئ.",
      fa: "رنگ مات مخملی ضد اثر انگشت با تُن گرم کشمیر.",
    },
    hex: "#CFC4B4",
    secondaryHex: "#C5B9A7",
    roughness: 0.78,
    metalness: 0.02,
  },
  {
    id: "matte-obsidian",
    category: "door",
    kind: "matte",
    name: { en: "Matte Obsidian Black", ar: "أسود أوبسيديان مطفي", fa: "مشکی ابسیدین مات" },
    finishBadge: { en: "Matte MDF", ar: "MDF مطفي", fa: "MDF مات" },
    note: {
      en: "Architectural ultra-matte black with low specular glare.",
      ar: "أسود معماري فائق الإطفاء بلمسة هادئة خالية من اللمعان.",
      fa: "مشکی معماری فوق‌مات با حداقل بازتاب نور.",
    },
    hex: "#1F2228",
    secondaryHex: "#181A1F",
    roughness: 0.8,
    metalness: 0.04,
  },
  {
    id: "gloss-white",
    category: "door",
    kind: "gloss",
    name: { en: "High-Gloss Pure White", ar: "أبيض نقي عالي اللمعان", fa: "سفید خالص های‌گلاس" },
    finishBadge: { en: "High-Gloss", ar: "هاي جلوس", fa: "های‌گلاس" },
    note: {
      en: "Mirror-smooth UV lacquer that expands bright Muscat interiors.",
      ar: "طلاء UV لامع كالمرآة يمنح إشراقة واتساعاً للمساحات الداخلية.",
      fa: "روکش براق آینه‌ای UV برای افزایش نور و دلبازی فضا.",
    },
    hex: "#F2F0EC",
    secondaryHex: "#EAE7E1",
    roughness: 0.09,
    metalness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
  },
  {
    id: "natural-walnut",
    category: "door",
    kind: "wood",
    name: { en: "Natural Walnut Wood", ar: "خشب جوز طبيعي", fa: "چوب گردوی طبیعی" },
    finishBadge: { en: "Wood Veneer", ar: "قشرة خشب", fa: "روکش چوب" },
    note: {
      en: "Warm bookmatched walnut grain with satin oil sheen.",
      ar: "عروق جوز طبيعية دافئة بطبقة حماية ساتانية ناعمة.",
      fa: "بافت گرم چوب گردوی طبیعی با پرداخت ساتن.",
    },
    hex: "#6B4930",
    secondaryHex: "#49301E",
    veinHex: "#876042",
    roughness: 0.56,
    metalness: 0.0,
    clearcoat: 0.14,
    clearcoatRoughness: 0.45,
  },
  {
    id: "smoked-oak",
    category: "door",
    kind: "wood",
    name: { en: "Smoked Oak Wood", ar: "بلوط مدخن", fa: "بلوط دودی" },
    finishBadge: { en: "Wood Veneer", ar: "قشرة خشب", fa: "روکش چوب" },
    note: {
      en: "Deep fumed oak veneer balancing organic texture and luxury.",
      ar: "قشرة بلوط مدخن داكن تجمع بين الدفء الطبيعي والفخامة.",
      fa: "روکش بلوط دودی با کنتراست عمیق و اصالت معماری.",
    },
    hex: "#504136",
    secondaryHex: "#312720",
    veinHex: "#6A5648",
    roughness: 0.62,
    metalness: 0.0,
    clearcoat: 0.1,
    clearcoatRoughness: 0.5,
  },
  {
    id: "warm-greige",
    category: "door",
    kind: "matte",
    name: { en: "Warm Greige Matte", ar: "جريج دافئ مطفي", fa: "گریژ گرم مات" },
    finishBadge: { en: "Matte MDF", ar: "MDF مطفي", fa: "MDF مات" },
    note: {
      en: "Timeless grey-beige neutral paired effortlessly with brass.",
      ar: "درجة رمادي بيج محايدة تتناغم بأناقة مع النحاس والرخام.",
      fa: "رنگ خنثی خاکستری-بژ ماندگار و هماهنگ با جزئیات طلایی.",
    },
    hex: "#9E9488",
    secondaryHex: "#948A7E",
    roughness: 0.76,
    metalness: 0.02,
  },
  {
    id: "deep-charcoal",
    category: "door",
    kind: "matte",
    name: { en: "Deep Charcoal Slate", ar: "فحمي داكن أردوازي", fa: "ذغالی اسلیت عمیق" },
    finishBadge: { en: "Matte MDF", ar: "MDF مطفي", fa: "MDF مات" },
    note: {
      en: "Cool mineral charcoal ideal for bold modern kitchens and closets.",
      ar: "رمادي فحمي عميق مثالي للمطابخ والخزائن العصرية الجريئة.",
      fa: "طوسی ذغالی معدنی برای آشپزخانه‌ها و کلوزت‌های مدرن.",
    },
    hex: "#383D44",
    secondaryHex: "#2F343A",
    roughness: 0.72,
    metalness: 0.06,
  },
];

export const ACCENT_MATERIALS: MaterialSwatch[] = [
  {
    id: "matching",
    category: "accent",
    kind: "matching",
    name: { en: "Matching Finish", ar: "مطابق لواجهة الأبواب", fa: "همسان با رنگ درب‌ها" },
    finishBadge: { en: "Seamless", ar: "متطابق", fa: "یکدست" },
    note: {
      en: "Uses the selected Door MDF finish across body and slats.",
      ar: "يطبق نفس خامة الواجهة المختارة على الهيكل والشرائح.",
      fa: "همان‌رنگ و هم‌جنس با MDF انتخاب‌شده برای درب‌ها.",
    },
    hex: "#CFC4B4",
    roughness: 0.75,
    metalness: 0.02,
  },
  {
    id: "accent-natural-oak",
    category: "accent",
    kind: "wood",
    name: { en: "Natural Oak", ar: "بلوط طبيعي", fa: "بلوط طبیعی" },
    finishBadge: { en: "Wood Veneer", ar: "قشرة خشب", fa: "روکش چوب" },
    note: {
      en: "Honeyed European oak adding warm contrast to niches and slats.",
      ar: "خشب بلوط طبيعي دافئ يبرز عمق التجاويف والشرائح الجدارية.",
      fa: "بلوط طبیعی روشن برای گرمی بخشیدن به قفسه‌ها و اسلت‌ها.",
    },
    hex: "#B58D60",
    secondaryHex: "#8F6A43",
    veinHex: "#CA9E70",
    roughness: 0.6,
    metalness: 0.0,
    clearcoat: 0.1,
    clearcoatRoughness: 0.48,
  },
  {
    id: "accent-dark-walnut",
    category: "accent",
    kind: "wood",
    name: { en: "Dark Walnut", ar: "جوز داكن", fa: "گردوی تیره" },
    finishBadge: { en: "Wood Veneer", ar: "قشرة خشب", fa: "روکش چوب" },
    note: {
      en: "Rich espresso-toned walnut framing shelves and slatted back panels.",
      ar: "خشب جوز داكن غني يؤطر الرفوف والشرائح الخلفية بفخامة.",
      fa: "چوب گردوی تیره با عمق رنگ بالا برای قاب‌بندی و اسلت‌ها.",
    },
    hex: "#4A3121",
    secondaryHex: "#2F1E14",
    veinHex: "#62412C",
    roughness: 0.56,
    metalness: 0.0,
    clearcoat: 0.16,
    clearcoatRoughness: 0.42,
  },
  {
    id: "accent-champagne-gold",
    category: "accent",
    kind: "metal",
    name: { en: "Champagne Gold Accent", ar: "تفاصيل ذهب شامبانيا", fa: "اکسنت طلایی شامپاینی" },
    finishBadge: { en: "Brushed Metal", ar: "معدن مصقول", fa: "فلز برس‌خورده" },
    note: {
      en: "Muted architectural champagne metallic framing and fluted trim.",
      ar: "تشطيب معدني شامبانيا مصقول للإطارات والتفاصيل المعمارية.",
      fa: "پوشش فلزی طلایی شامپاینی مات برای قاب‌ها و جزئیات.",
    },
    hex: "#C8A456",
    secondaryHex: "#A8843B",
    roughness: 0.28,
    metalness: 0.92,
  },
];

export const HARDWARE_FINISHES: MaterialSwatch[] = [
  {
    id: "hw-champagne-gold",
    category: "hardware",
    kind: "metal",
    name: { en: "Brushed Champagne Gold", ar: "ذهب شامبانيا مصقول", fa: "طلایی شامپاینی برس‌خورده" },
    finishBadge: { en: "Brushed PVD", ar: "PVD مصقول", fa: "PVD برس‌خورده" },
    note: {
      en: "Satin champagne PVD handles, hanging rails, and recessed trims.",
      ar: "مقابض وإكسسوارات بطلاء PVD شامبانيا مصقول مقاوم للخدش.",
      fa: "دستگیره‌ها و یراق‌آلات PVD شامپاینی مات و مقاوم در برابر خش.",
    },
    hex: "#CFAF68",
    secondaryHex: "#A98944",
    roughness: 0.24,
    metalness: 0.95,
  },
  {
    id: "hw-matte-black",
    category: "hardware",
    kind: "metal",
    name: { en: "Matte Black", ar: "أسود مطفي", fa: "مشکی مات" },
    finishBadge: { en: "Anodized", ar: "أنودايزد مطفي", fa: "آنودایز مات" },
    note: {
      en: "Powder-coated matte black pulls for crisp minimalist contrast.",
      ar: "مقابض سوداء مطفية تمنح تبايناً عصرياً حاداً وأنيقاً.",
      fa: "دستگیره‌های مشکی مات با کنتراست مدرن و دقیق.",
    },
    hex: "#1C1E22",
    secondaryHex: "#121316",
    roughness: 0.44,
    metalness: 0.78,
  },
  {
    id: "hw-brushed-steel",
    category: "hardware",
    kind: "metal",
    name: { en: "Brushed Steel", ar: "فولاذ مصقول", fa: "استیل برس‌خورده" },
    finishBadge: { en: "Stainless 304", ar: "ستانلس 304", fa: "استیل ۳۰۴" },
    note: {
      en: "Timeless satin stainless steel hardware suited to coastal Oman.",
      ar: "إكسسوارات ستانلس ستيل مصقول مقاوم للرطوبة ومناسب لمسقط.",
      fa: "یراق‌آلات استیل مات ضدزنگ مناسب اقلیم ساحلی عمان.",
    },
    hex: "#B8BDC4",
    secondaryHex: "#969CA5",
    roughness: 0.26,
    metalness: 0.94,
  },
];

export const COUNTERTOP_MATERIALS: MaterialSwatch[] = [
  {
    id: "stone-calacatta",
    category: "countertop",
    kind: "marble",
    name: { en: "Calacatta White Marble", ar: "رخام كالاكاتا أبيض", fa: "سنگ مرمر کالاکاتا سفید" },
    finishBadge: { en: "Honed Stone", ar: "رخام طبيعي", fa: "سنگ طبیعی" },
    note: {
      en: "Bright Italian-inspired white stone with soft grey and gold veining.",
      ar: "رخام أبيض مشرق تتخلله عروق رمادية وذهبية ناعمة.",
      fa: "سنگ سفید روشن با رگه‌های لطیف طوسی و طلایی.",
    },
    hex: "#ECE9E2",
    secondaryHex: "#A4A09B",
    veinHex: "#C6A66B",
    roughness: 0.22,
    metalness: 0.02,
    clearcoat: 0.38,
    clearcoatRoughness: 0.18,
  },
  {
    id: "stone-nero",
    category: "countertop",
    kind: "marble",
    name: { en: "Nero Marquina Black Marble", ar: "رخام نيرو ماركينا أسود", fa: "سنگ مرمر نرو مارکینا مشکی" },
    finishBadge: { en: "Polished Stone", ar: "رخام مصقول", fa: "سنگ صیقلی" },
    note: {
      en: "Dramatic obsidian marble veined in crisp white and subtle champagne.",
      ar: "رخام أسود فاخر بعروق بيضاء حادة ولمسات شامبانيا دقيقة.",
      fa: "مرمر مشکی عمیق با رگه‌های سفید و طلایی ظریف.",
    },
    hex: "#191B1F",
    secondaryHex: "#DCD8D0",
    veinHex: "#BFA263",
    roughness: 0.16,
    metalness: 0.04,
    clearcoat: 0.6,
    clearcoatRoughness: 0.12,
  },
  {
    id: "stone-travertine",
    category: "countertop",
    kind: "travertine",
    name: { en: "Warm Travertine", ar: "ترافرتين دافئ", fa: "تراورتن گرم" },
    finishBadge: { en: "Vein-Cut", ar: "حجر طبيعي", fa: "سنگ رگه‌دار" },
    note: {
      en: "Linear sand-beige travertine complementing Gulf villa interiors.",
      ar: "حجر ترافرتين بيج بخطوط طولية دافئة يناسب طابع الفلل العمانية.",
      fa: "سنگ تراورتن بژ با بافت خطی گرم هماهنگ با معماری عمان.",
    },
    hex: "#D7C8B3",
    secondaryHex: "#B5A189",
    veinHex: "#E6DAC8",
    roughness: 0.48,
    metalness: 0.0,
    clearcoat: 0.08,
    clearcoatRoughness: 0.4,
  },
];

export const STUDIO_COPY: Record<
  Language,
  {
    pageKicker: string;
    pageTitle: string;
    pageSubtitle: string;
    navLabel: string;
    modelLabel: string;
    tabs: {
      door: string;
      accent: string;
      hardware: string;
      countertop: string;
    };
    resetCamera: string;
    hideControls: string;
    showControls: string;
    dragHint: string;
    summaryKicker: string;
    summaryTitle: string;
    specModel: string;
    specDimensions: string;
    specDoor: string;
    specAccent: string;
    specHardware: string;
    specCountertop: string;
    notApplicableNote: string;
    whatsappCta: string;
    homeTeaserKicker: string;
    homeTeaserTitle: string;
    homeTeaserDesc: string;
    homeTeaserCta: string;
    webglFallbackTitle: string;
    webglFallbackDesc: string;
    countertopKitchenNote: string;
  }
> = {
  en: {
    pageKicker: "Interactive 3D Configurator",
    pageTitle: "Material Studio",
    pageSubtitle:
      "Rotate in 360°, compare matte, high-gloss, wood veneer, and stone finishes under studio lighting, and send your specification straight to our Muscat team.",
    navLabel: "Material Studio",
    modelLabel: "Model",
    tabs: {
      door: "Door MDF",
      accent: "Accent / Slats",
      hardware: "Hardware",
      countertop: "Countertop",
    },
    resetCamera: "Reset view",
    hideControls: "Hide controls",
    showControls: "Customize finishes",
    dragHint: "Drag to orbit · Scroll to zoom · H to toggle panel",
    summaryKicker: "Active Specification",
    summaryTitle: "Selected Material Schedule",
    specModel: "3D Model",
    specDimensions: "Reference Size",
    specDoor: "Door MDF Finish",
    specAccent: "Body / Slats Accent",
    specHardware: "Hardware & Trim",
    specCountertop: "Stone Countertop",
    notApplicableNote: "Used on Kitchen & TV Wall console",
    whatsappCta: "Request Quote with Selected Materials",
    homeTeaserKicker: "Interactive 3D Showroom",
    homeTeaserTitle: "Try Our Finishes in 3D",
    homeTeaserDesc:
      "Choose a closet, kitchen or TV wall and compare finishes before requesting a quote.",
    homeTeaserCta: "Open 3D Material Studio",
    webglFallbackTitle: "Interactive 3D Preview Unavailable",
    webglFallbackDesc:
      "Your browser could not initialize WebGL. You can still configure materials below and request a WhatsApp quote.",
    countertopKitchenNote: "Applies to stone countertop & console slab",
  },
  ar: {
    pageKicker: "مخصّص الخامات ثلاثي الأبعاد",
    pageTitle: "استوديو الخامات",
    pageSubtitle:
      "دوّر التصميم بزاوية 360°، وقارن خامات MDF المطفي والهاي جلوس وقشور الخشب والرخام تحت إضاءة الاستوديو، ثم أرسل اختيارك مباشرة إلى فريقنا في مسقط.",
    navLabel: "استوديو الخامات",
    modelLabel: "النموذج",
    tabs: {
      door: "واجهات MDF",
      accent: "الهيكل / الشرائح",
      hardware: "المقابض والإكسسوارات",
      countertop: "سطح الحجر",
    },
    resetCamera: "إعادة الضبط",
    hideControls: "إخفاء اللوحة",
    showControls: "تخصيص الخامات",
    dragHint: "اسحب للدوران · مرّر للتكبير · H لإخفاء اللوحة",
    summaryKicker: "المواصفات المختارة",
    summaryTitle: "ملخص الخامات والتشطيبات",
    specModel: "النموذج ثلاثي الأبعاد",
    specDimensions: "الأبعاد المرجعية",
    specDoor: "خامة أبواب MDF",
    specAccent: "خامة الهيكل / الشرائح",
    specHardware: "المقابض والتشطيب المعدني",
    specCountertop: "سطح الرخام / الحجر",
    notApplicableNote: "يُستخدم في المطبخ وسطح كونسول التلفاز",
    whatsappCta: "اطلب عرض سعر بهذه الخامات",
    homeTeaserKicker: "معرض تفاعلي ثلاثي الأبعاد",
    homeTeaserTitle: "جرّب خاماتنا ثلاثية الأبعاد",
    homeTeaserDesc:
      "اختر خزانة أو مطبخاً أو جدار تلفاز وقارن الخامات قبل طلب عرض السعر.",
    homeTeaserCta: "افتح استوديو الخامات",
    webglFallbackTitle: "المعاينة ثلاثية الأبعاد غير متاحة حالياً",
    webglFallbackDesc:
      "تعذّر تشغيل WebGL في هذا المتصفح. لا يزال بإمكانك اختيار الخامات أدناه وطلب عرض السعر عبر واتساب.",
    countertopKitchenNote: "يُطبّق على سطح المطبخ ولوح الكونسول",
  },
  fa: {
    pageKicker: "پیکربندی تعاملی سه‌بعدی",
    pageTitle: "استودیو متریال",
    pageSubtitle:
      "مدل‌ها را ۳۶۰ درجه بچرخانید، متریال MDF مات، های‌گلاس، روکش چوب و سنگ را زیر نور استودیو مقایسه کنید و مشخصات انتخابی را مستقیم برای تیم ما در مسقط بفرستید.",
    navLabel: "استودیو متریال",
    modelLabel: "مدل",
    tabs: {
      door: "درب MDF",
      accent: "بدنه / اسلت",
      hardware: "یراق و دستگیره",
      countertop: "صفحه سنگ",
    },
    resetCamera: "بازنشانی زاویه",
    hideControls: "مخفی کردن پنل",
    showControls: "انتخاب متریال",
    dragHint: "برای چرخش بکشید · اسکرول برای زوم · H برای پنل",
    summaryKicker: "مشخصات فعال",
    summaryTitle: "خلاصه متریال انتخاب‌شده",
    specModel: "مدل سه‌بعدی",
    specDimensions: "ابعاد مرجع",
    specDoor: "روکش MDF درب‌ها",
    specAccent: "متریال بدنه / اسلت",
    specHardware: "دستگیره و یراق‌آلات",
    specCountertop: "صفحه سنگی",
    notApplicableNote: "در مدل آشپزخانه و کنسول تی‌وی وال فعال است",
    whatsappCta: "استعلام قیمت با متریال انتخاب‌شده",
    homeTeaserKicker: "نمایشگاه تعاملی سه‌بعدی",
    homeTeaserTitle: "متریال‌های ما را به‌صورت سه‌بعدی امتحان کنید",
    homeTeaserDesc:
      "کلوزت، آشپزخانه یا تی‌وی وال را انتخاب کنید و پیش از درخواست قیمت، رنگ و روکش‌ها را مقایسه کنید.",
    homeTeaserCta: "ورود به استودیو متریال",
    webglFallbackTitle: "نمایش سه‌بعدی در دسترس نیست",
    webglFallbackDesc:
      "مرورگر شما نتوانست WebGL را راه‌اندازی کند. همچنان می‌توانید متریال را انتخاب و در واتساپ استعلام قیمت بگیرید.",
    countertopKitchenNote: "روی صفحه آشپزخانه و کنسول اعمال می‌شود",
  },
};

export function findSwatch(list: MaterialSwatch[], id: string): MaterialSwatch {
  return list.find((s) => s.id === id) ?? list[0];
}

export function findModelMeta(id: StudioModelId): StudioModelMeta {
  return STUDIO_MODELS.find((m) => m.id === id) ?? STUDIO_MODELS[0];
}

export function buildStudioWhatsAppUrl(selection: StudioSelection, lang: Language): string {
  const model = findModelMeta(selection.model);
  const door = findSwatch(DOOR_FINISHES, selection.doorId);
  const accent = findSwatch(ACCENT_MATERIALS, selection.accentId);
  const hardware = findSwatch(HARDWARE_FINISHES, selection.hardwareId);
  const countertop = findSwatch(COUNTERTOP_MATERIALS, selection.countertopId);

  const resolvedAccent =
    accent.id === "matching"
      ? `${accent.name[lang]} (${door.name[lang]})`
      : accent.name[lang];

  if (lang === "ar") {
    const lines = [
      "مرحباً فن التصميم المتميّز، أرغب في الحصول على عرض سعر بالمواصفات التالية من استوديو الخامات ثلاثي الأبعاد:",
      `• النموذج: ${model.label.ar}`,
      `• خامة أبواب MDF: ${door.name.ar}`,
      `• خامة الهيكل / الشرائح: ${resolvedAccent}`,
      `• المقابض والتشطيب المعدني: ${hardware.name.ar}`,
    ];
    if (model.usesCountertop) {
      lines.push(`• سطح الحجر: ${countertop.name.ar}`);
    }
    return buildWhatsAppUrl(lines.join("\n"));
  }

  if (lang === "fa") {
    const lines = [
      "سلام هنر طراحی متمایز، مایل به دریافت پیش‌فاکتور با مشخصات زیر از استودیو سه‌بعدی متریال هستم:",
      `• مدل: ${model.label.fa}`,
      `• روکش MDF درب‌ها: ${door.name.fa}`,
      `• متریال بدنه / اسلت: ${resolvedAccent}`,
      `• دستگیره و یراق‌آلات: ${hardware.name.fa}`,
    ];
    if (model.usesCountertop) {
      lines.push(`• صفحه سنگی: ${countertop.name.fa}`);
    }
    return buildWhatsAppUrl(lines.join("\n"));
  }

  const lines = [
    "Hello Outstanding Design Art, I would like to request a quote using these selections from your 3D Material Studio:",
    `• Model: ${model.label.en}`,
    `• Door MDF: ${door.name.en}`,
    `• Accent Material: ${resolvedAccent}`,
    `• Hardware: ${hardware.name.en}`,
  ];
  if (model.usesCountertop) {
    lines.push(`• Countertop: ${countertop.name.en}`);
  }
  return buildWhatsAppUrl(lines.join("\n"));
}
