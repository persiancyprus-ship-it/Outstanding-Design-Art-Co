import { STUDIO_MEDIA } from "../assets";
import type { Language, ProjectCategoryKey } from "../types";

export interface ImageHotspot {
  id: string;
  /** X position in percentage (0–100) relative to image container */
  x: number;
  /** Y position in percentage (0–100) relative to image container */
  y: number;
  title: Record<Language, string>;
  description: Record<Language, string>;
  specTag: Record<Language, string>;
}

export interface HotspotShowcaseScene {
  id: string;
  categoryKey: ProjectCategoryKey;
  image: string;
  label: Record<Language, string>;
  subtitle: Record<Language, string>;
  hotspots: ImageHotspot[];
}

export const CATEGORY_HOTSPOTS: Partial<Record<ProjectCategoryKey, ImageHotspot[]>> = {
  "dressing-room": [
    {
      id: "dr-led",
      x: 24,
      y: 34,
      title: {
        en: "Sensor-Activated Concealed LED Strip",
        ar: "شريط إضاءة LED مخفي بحساس حركة",
        fa: "نوار نور مخفی سنسوردار داخل کمد",
      },
      description: {
        en: "Warm 3000K recessed aluminum channels illuminate hanging zones automatically when you step inside or open doors.",
        ar: "قنوات ألمنيوم غائرة بإضاءة 3000K دافئة تضيء تلقائياً عند الاقتراب أو فتح الأبواب.",
        fa: "پروفیل‌های آلومینیومی توکار با نور گرم ۳۰۰۰ کلوین که با باز شدن درب یا حضور شما خودکار روشن می‌شوند.",
      },
      specTag: {
        en: "3000K · CRI 95+",
        ar: "3000K · دقة ألوان عالية",
        fa: "۳۰۰۰ کلوین · سنسوردار",
      },
    },
    {
      id: "dr-hinges",
      x: 78,
      y: 44,
      title: {
        en: "German Soft-Close Hinges",
        ar: "مفصلات ألمانية بإغلاق ناعم",
        fa: "لولاهای آرام‌بند آلمانی با ۵ سال ضمانت",
      },
      description: {
        en: "Concealed damping hinges engineered for silent, effortless motion and backed by a 5-year studio hardware warranty.",
        ar: "مفصلات مخفية متينة تضمن إغلاقاً صامتاً وسلساً مع ضمان حقيقي لمدة 5 سنوات.",
        fa: "یراق‌آلات مخفی با عملکرد کاملاً بی‌صدا و روان همراه با ۵ سال ضمانت واقعی استودیو.",
      },
      specTag: {
        en: "5-Year Warranty",
        ar: "ضمان 5 سنوات",
        fa: "۵ سال ضمانت",
      },
    },
    {
      id: "dr-glass",
      x: 52,
      y: 66,
      title: {
        en: "Velvet Watch & Jewelry Island",
        ar: "جزيرة مخملية للساعات والمجوهرات",
        fa: "جزیره کشودار با تقسیم‌بندی مخملی",
      },
      description: {
        en: "Low-iron tempered display glass framed in champagne trim over suede-lined organizers for watches and accessories.",
        ar: "زجاج عرض مقسّى بإطار ذهب شامبانيا فوق أدراج مبطّنة بالشمواه لحفظ الساعات والإكسسوارات.",
        fa: "شیشه سکوریت شفاف با قاب شامپاینی روی کشوهای مخملی مخصوص نظم‌دهی ساعت و جواهرات.",
      },
      specTag: {
        en: "Tempered Glass",
        ar: "زجاج مقسّى",
        fa: "شیشه سکوریت",
      },
    },
    {
      id: "dr-core",
      x: 38,
      y: 80,
      title: {
        en: "Moisture-Sealed Joinery Core",
        ar: "هيكل داخلي مقاوم للرطوبة",
        fa: "مغزی ضد رطوبت مناسب اقلیم مسقط",
      },
      description: {
        en: "Edge-banded high-density panels sealed against coastal humidity for lasting stability across Muscat villas.",
        ar: "ألواح عالية الكثافة مع شريط حواف محكم لحماية طويلة الأمد من رطوبة مسقط الساحلية.",
        fa: "پنل‌های متراکم با نوارکاری دقیق برای دوام طولانی در آب‌وهوای مرطوب مسقط.",
      },
      specTag: {
        en: "Coastal Grade",
        ar: "مناسب للمناخ الساحلي",
        fa: "مقاوم در برابر رطوبت",
      },
    },
  ],
  "kitchen-cabinets": [
    {
      id: "kt-countertop",
      x: 38,
      y: 59,
      title: {
        en: "Waterproof Countertop for Muscat Climate",
        ar: "سطح عمل مقاوم للماء ومناسب لمناخ مسقط",
        fa: "صفحه ضد آب مناسب آب‌وهوای مرطوب مسقط",
      },
      description: {
        en: "Non-porous engineered stone resists steam, stains, and coastal humidity while maintaining refined matte veining.",
        ar: "حجر هندسي غير مسامي يقاوم البخار والبقع ورطوبة الساحل مع عروق مطفية راقية.",
        fa: "سنگ مهندسی‌شده بدون خلل‌وفرج که در برابر بخار، لکه و رطوبت ساحلی مسقط کاملاً مقاوم است.",
      },
      specTag: {
        en: "100% Waterproof",
        ar: "مقاوم للماء ١٠٠٪",
        fa: "ضد آب و حرارت",
      },
    },
    {
      id: "kt-led",
      x: 58,
      y: 38,
      title: {
        en: "Concealed Under-Cabinet Task LED",
        ar: "إضاءة LED مخفية أسفل الخزائن العلوية",
        fa: "نور خطی مخفی زیر کابینت دیواری",
      },
      description: {
        en: "Diffused warm linear light bar recessed flush beneath upper units for shadow-free prep surfaces.",
        ar: "إضاءة خطية دافئة غائرة أسفل الوحدات العلوية لتوفير إنارة متوازنة بدون ظلال أثناء التحضير.",
        fa: "لاین نوری گرم و یکنواخت توکار برای روشنایی کامل صفحه کار بدون ایجاد سایه.",
      },
      specTag: {
        en: "IP44 Moisture-Safe",
        ar: "آمنة ضد الرطوبة",
        fa: "مقاوم در برابر بخار",
      },
    },
    {
      id: "kt-hinges",
      x: 73,
      y: 72,
      title: {
        en: "German Soft-Close Hinges & Runners",
        ar: "مفصلات وسكك ألمانية بإغلاق ناعم",
        fa: "لولا و ریل آرام‌بند آلمانی با ۵ سال ضمانت",
      },
      description: {
        en: "Full-extension damped drawers tested for 80,000+ cycles with a 5-year studio warranty.",
        ar: "أدراج بسحب كامل وتخميد ناعم مختبرة لأكثر من 80 ألف دورة مع ضمان 5 سنوات.",
        fa: "ریل‌های تمام‌بازشو و لولاهای آرام‌بند آلمانی تست‌شده برای استفاده سنگین با ۵ سال ضمانت.",
      },
      specTag: {
        en: "5-Year Warranty",
        ar: "ضمان 5 سنوات",
        fa: "۵ سال ضمانت",
      },
    },
    {
      id: "kt-finish",
      x: 22,
      y: 26,
      title: {
        en: "Anti-Fingerprint Matte UV Lacquer",
        ar: "طلاء UV مطفي مقاوم لبصمات الأصابع",
        fa: "روکش مات UV ضد اثر انگشت",
      },
      description: {
        en: "Velvet architectural surface keeps dark cabinetry clean, calm, and effortless to wipe daily.",
        ar: "سطح مخملي أنيق يحافظ على مظهر الخزائن الداكنة نظيفاً وسهل التنظيف يومياً.",
        fa: "سطح مخملی لوکس که ظاهر کابینت‌های تیره را همیشه تمیز و مقاوم در برابر لک نگه می‌دارد.",
      },
      specTag: {
        en: "Soft-Touch UV",
        ar: "ملمس مخملي UV",
        fa: "ضد لک و خش",
      },
    },
  ],
  closet: [
    {
      id: "cl-led",
      x: 56,
      y: 34,
      title: {
        en: "Sensor-Activated Concealed LED Strip",
        ar: "نوار إضاءة مخفي بحساس داخل الخزانة",
        fa: "نوار نور مخفی سنسوردار داخل کمد",
      },
      description: {
        en: "Automatic warm vertical LED lighting embedded inside shelf walls activates the moment doors open.",
        ar: "إضاءة عمودية دافئة مدمجة داخل الجدران الجانبية تعمل تلقائياً فور فتح أبواب الخزانة.",
        fa: "نورپردازی خطی گرم و عمودی داخل بدنه کمد که به محض باز شدن درب به‌صورت خودکار روشن می‌شود.",
      },
      specTag: {
        en: "Auto Sensor LED",
        ar: "حساس تلقائي",
        fa: "روشن‌شدن خودکار",
      },
    },
    {
      id: "cl-hinges",
      x: 26,
      y: 52,
      title: {
        en: "German Soft-Close Hinges",
        ar: "مفصلات ألمانية بإغلاق ناعم",
        fa: "لولاهای آرام‌بند آلمانی با ۵ سال ضمانت",
      },
      description: {
        en: "Precision zero-slam hinges keeping floor-to-ceiling tall doors perfectly aligned over years of daily use.",
        ar: "مفصلات دقيقة تحافظ على استقامة الأبواب الممتدة حتى السقف مع ضمان 5 سنوات.",
        fa: "یراق‌آلات دقیق آلمانی برای تنظیم ماندگار درب‌های قدی کف تا سقف همراه با ۵ سال ضمانت.",
      },
      specTag: {
        en: "5-Year Warranty",
        ar: "ضمان 5 سنوات",
        fa: "۵ سال ضمانت",
      },
    },
    {
      id: "cl-core",
      x: 68,
      y: 72,
      title: {
        en: "Moisture-Resistant Sealed MDF Core",
        ar: "خامة داخلية محكمة مقاومة للرطوبة",
        fa: "صفحه ضد رطوبت مناسب آب‌وهوای مسقط",
      },
      description: {
        en: "PUR edge-banded boards engineered to resist swelling and warping in Muscat's coastal humidity.",
        ar: "ألواح مختومة بتقنية PUR لمقاومة الرطوبة الساحلية والتغيرات الحرارية في مسقط.",
        fa: "مغزی مرغوب با نوارکاری مقاوم در برابر بخار و رطوبت ویژه ویلاهای مسقط.",
      },
      specTag: {
        en: "PUR Edge-Band",
        ar: "حواف PUR محكمة",
        fa: "مقاوم در برابر رطوبت",
      },
    },
  ],
  "tv-stand": [
    {
      id: "tv-wiring",
      x: 50,
      y: 44,
      title: {
        en: "Concealed Cable Routing Channel",
        ar: "قنوات مخفية لتمديد الكابلات",
        fa: "کانال مخفی عبور کابل و تجهیزات",
      },
      description: {
        en: "Hidden service chase behind marble and slatted panels keeps power and HDMI lines completely out of sight.",
        ar: "مسار صيانة مخفي خلف ألواح الرخام والشرائح لإخفاء جميع الأسلاك بالكامل.",
        fa: "فضای سرویس مخفی پشت پنل سنگ و چوب برای حذف کامل سیم‌ها و اتصالات مزاحم.",
      },
      specTag: {
        en: "Clean Wall Mount",
        ar: "تصميم خالٍ من الأسلاك",
        fa: "بدون سیم‌کشی نمایان",
      },
    },
    {
      id: "tv-slats",
      x: 24,
      y: 38,
      title: {
        en: "Fluted Veneer & Ambient Backlight",
        ar: "شرائح خشبية مخددة مع إضاءة خلفية",
        fa: "اسلت چوبی با نور مخفی محیطی",
      },
      description: {
        en: "Precision-spaced architectural slats paired with indirect glare-free cinema lighting.",
        ar: "شرائح خشبية موزعة بدقة مع إضاءة غير مباشرة مريحة للعين أثناء المشاهدة.",
        fa: "چیدمان دقیق اسلت‌های چوبی همراه با نور غیرمستقیم بدون بازتاب روی نمایشگر.",
      },
      specTag: {
        en: "Acoustic Detail",
        ar: "تفاصيل معمارية",
        fa: "نورپردازی سینمایی",
      },
    },
    {
      id: "tv-console",
      x: 68,
      y: 72,
      title: {
        en: "Floating Soft-Close Media Console",
        ar: "كونسول عائم بإغلاق ناعم",
        fa: "کنسول شناور با ریل آرام‌بند آلمانی",
      },
      description: {
        en: "Reinforced wall-anchored steel brackets supporting ventilated drawers and stone top slab.",
        ar: "حوامل فولاذية مخفية تدعم أدراجاً مهواة وسطحاً علوياً من الحجر الطبيعي.",
        fa: "شاسی فلزی مخفی برای تحمل وزن بالا همراه با ریل‌های آرام‌بند با ۵ سال ضمانت.",
      },
      specTag: {
        en: "5-Year Warranty",
        ar: "ضمان 5 سنوات",
        fa: "۵ سال ضمانت",
      },
    },
  ],
  "entrance-wall": [
    {
      id: "en-mirror",
      x: 50,
      y: 38,
      title: {
        en: "Brushed Brass Framed Feature Mirror",
        ar: "مرآة ديكورية بإطار نحاسي مصقول",
        fa: "آینه شاخص با قاب برنجی مات",
      },
      description: {
        en: "Custom curved brass profile with concealed rear halo glow welcoming guests with warm depth.",
        ar: "إطار نحاسي دائري مخصّص مع هالة إضاءة خلفية مخفية ترحّب بالضيوف بدفء وأناقة.",
        fa: "پروفیل برنجی سفارشی با نور هاله‌ای مخفی برای خلق جلوه اولیه گرم و ماندگار.",
      },
      specTag: {
        en: "PVD Brushed Brass",
        ar: "نحاس PVD مصقول",
        fa: "پوشش PVD مات",
      },
    },
    {
      id: "en-slats",
      x: 24,
      y: 52,
      title: {
        en: "Moisture-Sealed Fluted Wall Cladding",
        ar: "تكسيات جدارية مخددة مقاومة للرطوبة",
        fa: "پنل دیواری شیاردار مقاوم در برابر رطوبت",
      },
      description: {
        en: "Precision timber fluting sealed against humidity and framed with vertical architectural shadow gaps.",
        ar: "شرائح خشبية معالجة ضد الرطوبة مع فواصل ظل معمارية دقيقة.",
        fa: "دیوارکوب چوبی مقاوم در برابر رطوبت مسقط با خطوط سایه‌دار دقیق.",
      },
      specTag: {
        en: "Coastal Grade",
        ar: "مقاوم للرطوبة",
        fa: "ویژه اقلیم مسقط",
      },
    },
    {
      id: "en-console",
      x: 52,
      y: 65,
      title: {
        en: "Floating Marble Entry Console",
        ar: "كونسول رخامي عائم للمدخل",
        fa: "کنسول سنگی شناور ورودی",
      },
      description: {
        en: "Miter-joined veined stone slab anchored flush to the wall with hidden structural framing.",
        ar: "لوح رخام بتجميع مائل دقيق مثبّت بهيكل مخفي داخل الجدار لمظهر عائم متكامل.",
        fa: "سنگ طبیعی فارسی‌برشده با نصب کاملاً مخفی برای نمایش ظاهری معلق و لوکس.",
      },
      specTag: {
        en: "Natural Stone",
        ar: "حجر طبيعي",
        fa: "سنگ طبیعی",
      },
    },
  ],
};

export const HOTSPOT_SHOWCASE_SCENES: HotspotShowcaseScene[] = [
  {
    id: "dressing-room",
    categoryKey: "dressing-room",
    image: STUDIO_MEDIA.dressingSuite,
    label: {
      en: "Dressing Room Details",
      ar: "تفاصيل غرفة الملابس",
      fa: "جزئیات اتاق لباس (دریسینگ روم)",
    },
    subtitle: {
      en: "Hover or tap each glowing gold point to inspect the hidden engineering behind our joinery.",
      ar: "مرّر المؤشر أو انقر على النقاط الذهبية لاكتشاف التفاصيل الهندسية خلف كل خزانة.",
      fa: "روی نقاط نورانی طلایی کلیک کنید یا موس را ببرید تا کیفیت ساخت و یراق‌آلات را ببینید.",
    },
    hotspots: CATEGORY_HOTSPOTS["dressing-room"]!,
  },
  {
    id: "kitchen-cabinets",
    categoryKey: "kitchen-cabinets",
    image: STUDIO_MEDIA.kitchenLuxury,
    label: {
      en: "Kitchen Craft Details",
      ar: "تفاصيل المطبخ الحديث",
      fa: "جزئیات آشپزخانه مدرن",
    },
    subtitle: {
      en: "Explore how waterproof stone, German soft-close hardware, and recessed LEDs perform in Muscat.",
      ar: "اكتشف كيف تتكامل أسطح الحجر المقاومة للماء والمفصلات الألمانية والإضاءة المخفية في مسقط.",
      fa: "ببینید صفحه ضد آب، لولاهای آلمانی و نور مخفی چطور برای آب‌وهوای مسقط طراحی شده‌اند.",
    },
    hotspots: CATEGORY_HOTSPOTS["kitchen-cabinets"]!,
  },
];

export interface MuscatDistrictPin {
  id: string;
  /** Exact location string in English dataset (`project.location`) for zero-mismatch linking */
  enLocationMatch: string;
  shortLabel: Record<Language, string>;
  /** Position on stylized SVG map (viewBox 0 0 1000 540) */
  x: number;
  y: number;
  /** Label alignment offset to prevent overlapping neighboring pins */
  labelAnchor?: "top" | "bottom" | "left" | "right";
}

/**
 * Exact 12 Muscat neighborhoods from our real 18-project dataset (west-to-east coastal layout)
 */
export const MUSCAT_DISTRICT_PINS: MuscatDistrictPin[] = [
  {
    id: "seeb",
    enLocationMatch: "Seeb, Muscat, Oman",
    shortLabel: { en: "Seeb", ar: "السيب", fa: "السیب" },
    x: 135,
    y: 162,
    labelAnchor: "top",
  },
  {
    id: "al-khoud",
    enLocationMatch: "Al Khoud, Muscat, Oman",
    shortLabel: { en: "Al Khoud", ar: "الخوض", fa: "الخوض" },
    x: 176,
    y: 274,
    labelAnchor: "left",
  },
  {
    id: "al-khoud-6",
    enLocationMatch: "Al Khoud 6, Muscat, Oman",
    shortLabel: { en: "Al Khoud 6", ar: "الخوض ٦", fa: "الخوض ۶" },
    x: 248,
    y: 342,
    labelAnchor: "bottom",
  },
  {
    id: "al-hail-north",
    enLocationMatch: "Al Hail North, Muscat, Oman",
    shortLabel: { en: "Al Hail North", ar: "الحيل الشمالية", fa: "الحیل شمالی" },
    x: 256,
    y: 184,
    labelAnchor: "top",
  },
  {
    id: "falaj-ash-sham",
    enLocationMatch: "Falaj Ash-Sham, Muscat, Oman",
    shortLabel: { en: "Falaj Ash-Sham", ar: "فلج الشام", fa: "فلج الشام" },
    x: 348,
    y: 412,
    labelAnchor: "bottom",
  },
  {
    id: "muscat-hills",
    enLocationMatch: "Muscat Hills, Muscat, Oman",
    shortLabel: { en: "Muscat Hills", ar: "مسقط هيلز", fa: "مسقط هیلز" },
    x: 382,
    y: 240,
    labelAnchor: "top",
  },
  {
    id: "al-ansab",
    enLocationMatch: "Al Ansab, Muscat, Oman",
    shortLabel: { en: "Al Ansab", ar: "الأنصب", fa: "الانصب" },
    x: 452,
    y: 382,
    labelAnchor: "bottom",
  },
  {
    id: "azaiba",
    enLocationMatch: "Azaiba, Muscat, Oman",
    shortLabel: { en: "Azaiba", ar: "العذيبة", fa: "العذیبه" },
    x: 486,
    y: 196,
    labelAnchor: "top",
  },
  {
    id: "bawshar-heights",
    enLocationMatch: "Bawshar Heights, Muscat, Oman",
    shortLabel: { en: "Bawshar Heights", ar: "مرتفعات بوشر", fa: "ارتفاعات بوشر" },
    x: 548,
    y: 326,
    labelAnchor: "right",
  },
  {
    id: "bawshar",
    enLocationMatch: "Bawshar, Muscat, Oman",
    shortLabel: { en: "Bawshar", ar: "بوشر", fa: "بوشر" },
    x: 576,
    y: 248,
    labelAnchor: "top",
  },
  {
    id: "qurum",
    enLocationMatch: "Qurum, Muscat, Oman",
    shortLabel: { en: "Qurum", ar: "القرم", fa: "القرم" },
    x: 716,
    y: 214,
    labelAnchor: "top",
  },
  {
    id: "jabal-al-sifah",
    enLocationMatch: "Jabal Al Sifah, Muscat, Oman",
    shortLabel: { en: "Jabal Al Sifah", ar: "جبل السيفة", fa: "جبل السیفه" },
    x: 892,
    y: 326,
    labelAnchor: "top",
  },
];
