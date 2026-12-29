import { STUDIO_MEDIA } from "../assets";
import type { Language, Project, ProjectCategoryKey } from "../types";

export interface RawProjectRecord {
  id: number | string;
  lang: Language;
  title: string;
  slug: string;
  category: string;
  location: string;
  date: string;
  translationGroup: string;
  cover: string;
  gallery: string[];
  videoEmbed?: string;
}

function mapCategoryKey(category: string): ProjectCategoryKey {
  const normalized = category.trim().toLowerCase();
  if (normalized === "closet" || normalized.includes("كلوز") || normalized.includes("کلوزت")) {
    return "closet";
  }
  if (normalized === "tv stand" || normalized.includes("التلفاز") || normalized.includes("تی‌وی")) {
    return "tv-stand";
  }
  if (
    normalized === "entrance wall decoration" ||
    normalized.includes("المدخل") ||
    normalized.includes("ورودی")
  ) {
    return "entrance-wall";
  }
  if (
    normalized === "kitchen cabinets" ||
    normalized.includes("المطبخ") ||
    normalized.includes("کابینت")
  ) {
    return "kitchen-cabinets";
  }
  if (
    normalized === "dressing room" ||
    normalized.includes("الملابس") ||
    normalized.includes("اتاق لباس")
  ) {
    return "dressing-room";
  }
  if (
    normalized === "coffee bar" ||
    normalized.includes("القهوة") ||
    normalized.includes("کافی‌بار")
  ) {
    return "coffee-bar";
  }
  if (
    normalized === "boys room decoration" ||
    normalized.includes("الأولاد") ||
    normalized.includes("پسرانه")
  ) {
    return "boys-room";
  }
  if (
    normalized === "girls room decoration" ||
    normalized.includes("البنات") ||
    normalized.includes("دخترانه")
  ) {
    return "girls-room";
  }
  return "closet";
}

const FEATURED_GROUPS = new Set<string>([
  "pll_69245a4752663", // Closet Project – Al Khoud
  "pll_692457535f365", // Entrance Wall Decoration – Bawshar Heights
  "pll_6924559c092c7", // Boys Room Decoration – Bawshar Heights
  "pll_6924588a351a6", // TV Stand Project – Jabal Al Sifah
  "pll_692454b086ae5", // Kitchen Cabinets Project – Seeb
  "pll_6924530ae014b", // Dressing Room Project – Azaiba
]);

/** All 36 exact bilingual records (18 EN + 18 AR) imported from lovable-data.json */
const REAL_EN_AR_RECORDS: RawProjectRecord[] = [
  {
    id: 2583,
    lang: "en",
    title: "Closet Project – Al Khoud, Muscat",
    slug: "closet-project-al-khoud-muscat",
    category: "Closet",
    location: "Al Khoud, Muscat, Oman",
    date: "November 20, 2025",
    translationGroup: "pll_69245a4752663",
    cover: "/uploads/2025/11/cover-project1.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-16-04.webp",
      "/uploads/2025/11/photo_2025-11-13_20-16-13.webp",
      "/uploads/2025/11/photo_2025-11-13_20-16-17.webp",
      "/uploads/2025/11/photo_2025-11-13_20-16-36.webp",
      "/uploads/2025/11/photo_2025-11-13_20-16-45.webp",
    ],
  },
  {
    id: 2591,
    lang: "en",
    title: "Tv Stand project - Al Khoud 6, Muscat",
    slug: "tv-stand-project-al-khoud-6-muscat",
    category: "Tv Stand",
    location: "Al Khoud 6, Muscat, Oman",
    date: "November 20, 2025",
    translationGroup: "pll_692459eabb6d9",
    cover: "/uploads/2025/11/cover-project2.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-18-11.webp",
      "/uploads/2025/11/photo_2025-11-13_20-17-37.webp",
      "/uploads/2025/11/photo_2025-11-13_20-18-38.webp",
    ],
  },
  {
    id: 2596,
    lang: "en",
    title: "Closet Project – Bawshar, Muscat",
    slug: "closet-project-bawshar-muscat",
    category: "Closet",
    location: "Bawshar, Muscat, Oman",
    date: "November 20, 2025",
    translationGroup: "pll_6924595fa5a51",
    cover: "/uploads/2025/11/Closet-Project-–-Bawshar-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-00-09.webp",
      "/uploads/2025/11/photo_2025-11-13_20-01-24.webp",
      "/uploads/2025/11/photo_2025-11-13_20-01-32.webp",
      "/uploads/2025/11/photo_2025-11-13_20-01-36-1.webp",
    ],
  },
  {
    id: 2602,
    lang: "en",
    title: "Closet Project – Falaj Ash-Sham, Muscat",
    slug: "closet-project-falaj-ash-sham-muscat",
    category: "Closet",
    location: "Falaj Ash-Sham, Muscat, Oman",
    date: "November 20, 2025",
    translationGroup: "pll_692459068858b",
    cover: "/uploads/2025/11/Closet-Project-–-Falaj-Ash-Sham-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-00-34.webp",
      "/uploads/2025/11/photo_2025-11-13_20-00-43.webp",
      "/uploads/2025/11/photo_2025-11-13_20-00-47.webp",
    ],
  },
  {
    id: 2610,
    lang: "en",
    title: "TV Stand Project – Jabal Al Sifah, Muscat",
    slug: "tv-stand-project-jabal-al-sifah-muscat",
    category: "Tv Stand",
    location: "Jabal Al Sifah, Muscat, Oman",
    date: "November 20, 2025",
    translationGroup: "pll_6924588a351a6",
    cover: "/uploads/2025/11/TV-Stand-Project-–-Jabal-Al-Sifah-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-02-15.webp",
      "/uploads/2025/11/photo_2025-11-13_20-06-31.webp",
      "/uploads/2025/11/photo_2025-11-13_20-02-04.webp",
      "/uploads/2025/11/photo_2025-11-13_20-02-00.webp",
    ],
  },
  {
    id: 2620,
    lang: "en",
    title: "Closet Project – Al Ansab, Muscat",
    slug: "closet-project-al-ansab-muscat",
    category: "Closet",
    location: "Al Ansab, Muscat, Oman",
    date: "November 20, 2025",
    translationGroup: "pll_692457d54ecd4",
    cover: "/uploads/2025/11/Modern-Closet-Project-–-Al-Ansab-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-02-52.webp",
      "/uploads/2025/11/photo_2025-11-13_20-03-00.webp",
      "/uploads/2025/11/photo_2025-11-13_20-03-04.webp",
      "/uploads/2025/11/photo_2025-11-13_20-03-50.webp",
      "/uploads/2025/11/photo_2025-11-13_20-03-08.webp",
    ],
  },
  {
    id: 2628,
    lang: "en",
    title: "Entrance Wall Decoration - Bawshar Heights, Muscat",
    slug: "entrance-wall-decoration-bawshar-heights-muscat",
    category: "Entrance Wall Decoration",
    location: "Bawshar Heights, Muscat, Oman",
    date: "November 20, 2025",
    translationGroup: "pll_692457535f365",
    cover: "/uploads/2025/11/Entrance-Wall-Decoration-–-Bawshar-Heights-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-04-37.webp",
      "/uploads/2025/11/photo_2025-11-13_20-04-50.webp",
      "/uploads/2025/11/photo_2025-11-13_20-17-00.webp",
    ],
  },
  {
    id: 2638,
    lang: "en",
    title: "Closet Project - Bawshar Heights, Muscat",
    slug: "closet-project-bawshar-heights-muscat",
    category: "Closet",
    location: "Bawshar Heights, Muscat, Oman",
    date: "November 20, 2025",
    translationGroup: "pll_692456837faeb",
    cover: "/uploads/2025/11/Closet-Project-–-Bawshar-Heights-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-07-02.webp",
      "/uploads/2025/11/photo_2025-11-13_20-07-41.webp",
      "/uploads/2025/11/photo_2025-11-13_20-07-08.webp",
      "/uploads/2025/11/photo_2025-11-13_20-06-49.webp",
      "/uploads/2025/11/photo_2025-11-13_20-06-38.webp",
    ],
  },
  {
    id: 2648,
    lang: "en",
    title: "Closet Project - Bawshar Heights, Muscat",
    slug: "closet-project-bawshar-heights-muscat-2",
    category: "Closet",
    location: "Bawshar Heights, Muscat, Oman",
    date: "November 20, 2025",
    translationGroup: "pll_692455e99d79b",
    cover: "/uploads/2025/11/Closet-Project2-–-Bawshar-Heights-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-07-56.webp",
      "/uploads/2025/11/photo_2025-11-13_20-08-02.webp",
      "/uploads/2025/11/photo_2025-11-13_20-08-08.webp",
    ],
  },
  {
    id: 2653,
    lang: "en",
    title: "Boys Room Decoration – Bawshar Heights, Muscat",
    slug: "boys-room-decoration-bawshar-heights-muscat",
    category: "Boys Room Decoration",
    location: "Bawshar Heights, Muscat, Oman",
    date: "November 20, 2025",
    translationGroup: "pll_6924559c092c7",
    cover: "/uploads/2025/11/Boys-Room-Decoration-–-Bawshar-Heights-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-09-17.webp",
      "/uploads/2025/11/photo_2025-11-13_20-08-42.webp",
      "/uploads/2025/11/photo_2025-11-13_20-08-22.webp",
      "/uploads/2025/11/photo_2025-11-13_20-08-15.webp",
    ],
  },
  {
    id: 2659,
    lang: "en",
    title: "Closet Project - Qurum, Muscat",
    slug: "closet-project-qurum-muscat",
    category: "Closet",
    location: "Qurum, Muscat, Oman",
    date: "November 20, 2025",
    translationGroup: "pll_69245554ea882",
    cover: "/uploads/2025/11/Closet-Project-–-Qurum-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-09-25.webp",
      "/uploads/2025/11/photo_2025-11-13_20-09-48.webp",
      "/uploads/2025/11/photo_2025-11-13_20-09-53.webp",
    ],
  },
  {
    id: 2664,
    lang: "en",
    title: "Coffee Bar Project - Seeb, Muscat",
    slug: "coffee-bar-project-seeb-muscat",
    category: "Coffee Bar",
    location: "Seeb, Muscat, Oman",
    date: "November 20, 2025",
    translationGroup: "pll_692455025640c",
    cover: "/uploads/2025/11/Coffee-Bar-Project-–-Seeb-Muscat.webp",
    gallery: [
      "/uploads/2025/11/WhatsApp-Image-2025-11-19-at-01.12.49.jpeg",
      "/uploads/2025/11/photo_2025-11-13_20-11-44.webp",
    ],
  },
  {
    id: 2669,
    lang: "en",
    title: "Kitchen Cabinets Project - Seeb, Muscat",
    slug: "kitchen-cabinets-project-seeb-muscat",
    category: "Kitchen Cabinets",
    location: "Seeb, Muscat, Oman",
    date: "November 20, 2025",
    translationGroup: "pll_692454b086ae5",
    cover: "/uploads/2025/11/Kitchen-Cabinets-Project-–-Seeb-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-11-05.webp",
      "/uploads/2025/11/photo_2025-11-13_20-11-29-1.webp",
      "/uploads/2025/11/photo_2025-11-13_20-11-39-1.webp",
    ],
  },
  {
    id: 2674,
    lang: "en",
    title: "Girls Room Decoration – Al Hail North, Muscat",
    slug: "girls-room-decoration-al-hail-north-muscat",
    category: "Girls Room Decoration",
    location: "Al Hail North, Muscat, Oman",
    date: "November 20, 2025",
    translationGroup: "pll_69245466476e0",
    cover: "/uploads/2025/11/Girls-Room-Decoration-–-Al-Hail-North-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-12-59.webp",
      "/uploads/2025/11/photo_2025-11-13_20-11-56.webp",
      "/uploads/2025/11/photo_2025-11-13_20-11-49.webp",
    ],
  },
  {
    id: 2679,
    lang: "en",
    title: "Closet Project - Muscat Hills, Muscat",
    slug: "closet-project-muscat-hills-muscat",
    category: "Closet",
    location: "Muscat Hills, Muscat, Oman",
    date: "November 20, 2025",
    translationGroup: "pll_692454016b210",
    cover: "/uploads/2025/11/Closet-Project-Muscat-Hills-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-13-38.webp",
      "/uploads/2025/11/photo_2025-11-13_20-13-41.webp",
      "/uploads/2025/11/photo_2025-11-13_20-13-53.webp",
      "/uploads/2025/11/photo_2025-11-13_20-13-17.webp",
      "/uploads/2025/11/photo_2025-11-13_20-13-13.webp",
    ],
  },
  {
    id: 2686,
    lang: "en",
    title: "Closet Project – Azaiba, Muscat",
    slug: "closet-project-azaiba-muscat",
    category: "Closet",
    location: "Azaiba, Muscat, Oman",
    date: "November 20, 2025",
    translationGroup: "pll_6924537be0afb",
    cover: "/uploads/2025/11/Closet-Project-–-Azaiba-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-14-21.webp",
      "/uploads/2025/11/photo_2025-11-13_20-14-18.webp",
      "/uploads/2025/11/photo_2025-11-13_20-14-12.webp",
      "/uploads/2025/11/photo_2025-11-13_20-14-06.webp",
    ],
  },
  {
    id: 2693,
    lang: "en",
    title: "Dressing Room Project – Azaiba, Muscat",
    slug: "dressing-room-project-azaiba-muscat",
    category: "Dressing Room",
    location: "Azaiba, Muscat, Oman",
    date: "November 20, 2025",
    translationGroup: "pll_6924530ae014b",
    cover: "/uploads/2025/11/Dressing-Room-Project-–-Azaiba-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-14-52-1.webp",
      "/uploads/2025/11/photo_2025-11-13_20-14-46.webp",
      "/uploads/2025/11/photo_2025-11-13_20-15-36.webp",
    ],
  },
  {
    id: 2698,
    lang: "en",
    title: "Entrance Wall Decoration – Al Ansab, Muscat",
    slug: "entrance-wall-decoration-al-ansab-muscat",
    category: "Entrance Wall Decoration",
    location: "Al Ansab, Muscat, Oman",
    date: "November 20, 2025",
    translationGroup: "pll_692450fd99293",
    cover: "/uploads/2025/11/Entrance-Wall-Decoration-–-Al-Ansab-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-17-08-1.webp",
      "/uploads/2025/11/photo_2025-11-13_20-15-17.webp",
      "/uploads/2025/11/photo_2025-11-13_20-28-37-2.webp",
    ],
  },
  {
    id: 3169,
    lang: "ar",
    title: "ديكور جدار المدخل – الأنصب، مسقط",
    slug: "ديكور-جدار-المدخل-الأنصب،-مسقط",
    category: "ديكور جدار المدخل",
    location: "الأنصب، مسقط، عُمان",
    date: "November 20, 2025",
    translationGroup: "pll_692450fd99293",
    cover: "/uploads/2025/11/Entrance-Wall-Decoration-–-Al-Ansab-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-17-08-1.webp",
      "/uploads/2025/11/photo_2025-11-13_20-15-17.webp",
      "/uploads/2025/11/photo_2025-11-13_20-28-37-2.webp",
    ],
  },
  {
    id: 3171,
    lang: "ar",
    title: "مشروع غرفة الملابس – العذيبة، مسقط",
    slug: "مشروع-غرفة-الملابس-العذيبة،-مسقط",
    category: "غرفة الملابس",
    location: "العذيبة، مسقط، عُمان",
    date: "November 20, 2025",
    translationGroup: "pll_6924530ae014b",
    cover: "/uploads/2025/11/Dressing-Room-Project-–-Azaiba-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-14-52-1.webp",
      "/uploads/2025/11/photo_2025-11-13_20-14-46.webp",
      "/uploads/2025/11/photo_2025-11-13_20-15-36.webp",
    ],
  },
  {
    id: 3172,
    lang: "ar",
    title: "مشروع الخزانة (الكُلوزِت) – العذيبة، مسقط",
    slug: "مشروع-الخزانة-الكُلوزِت-العذيبة،-م",
    category: "الخزانة (الكُلوزِت)",
    location: "العذيبة، مسقط، عُمان",
    date: "November 20, 2025",
    translationGroup: "pll_6924537be0afb",
    cover: "/uploads/2025/11/Closet-Project-–-Azaiba-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-14-21.webp",
      "/uploads/2025/11/photo_2025-11-13_20-14-18.webp",
      "/uploads/2025/11/photo_2025-11-13_20-14-12.webp",
      "/uploads/2025/11/photo_2025-11-13_20-14-06.webp",
    ],
  },
  {
    id: 3173,
    lang: "ar",
    title: "مشروع الخزانة (الكُلوزِت) – مسقط هيلز، مسقط",
    slug: "مشروع-الخزانة-الكُلوزِت-مسقط-هيلز،",
    category: "الخزانة (الكُلوزِت)",
    location: "مسقط هيلز، مسقط، عُمان",
    date: "November 20, 2025",
    translationGroup: "pll_692454016b210",
    cover: "/uploads/2025/11/Closet-Project-Muscat-Hills-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-13-38.webp",
      "/uploads/2025/11/photo_2025-11-13_20-13-41.webp",
      "/uploads/2025/11/photo_2025-11-13_20-13-53.webp",
      "/uploads/2025/11/photo_2025-11-13_20-13-17.webp",
      "/uploads/2025/11/photo_2025-11-13_20-13-13.webp",
    ],
  },
  {
    id: 3174,
    lang: "ar",
    title: "ديكور غرفة البنات – الحيل الشمالية، مسقط",
    slug: "ديكور-غرفة-البنات-الحيل-الشمالية،-م",
    category: "ديكور غرف البنات",
    location: "الحيل الشمالية، مسقط، عُمان",
    date: "November 20, 2025",
    translationGroup: "pll_69245466476e0",
    cover: "/uploads/2025/11/Girls-Room-Decoration-–-Al-Hail-North-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-12-59.webp",
      "/uploads/2025/11/photo_2025-11-13_20-11-56.webp",
      "/uploads/2025/11/photo_2025-11-13_20-11-49.webp",
    ],
  },
  {
    id: 3175,
    lang: "ar",
    title: "مشروع خزائن المطبخ – السيب، مسقط",
    slug: "مشروع-خزائن-المطبخ-السيب،-مسقط",
    category: "خزائن المطبخ",
    location: "السيب، مسقط، عُمان",
    date: "November 20, 2025",
    translationGroup: "pll_692454b086ae5",
    cover: "/uploads/2025/11/Kitchen-Cabinets-Project-–-Seeb-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-11-05.webp",
      "/uploads/2025/11/photo_2025-11-13_20-11-29-1.webp",
      "/uploads/2025/11/photo_2025-11-13_20-11-39-1.webp",
    ],
  },
  {
    id: 3176,
    lang: "ar",
    title: "مشروع ركن القهوة – السيب، مسقط",
    slug: "مشروع-ركن-القهوة-السيب،-مسقط",
    category: "ركن القهوة",
    location: "السيب، مسقط، عُمان",
    date: "November 20, 2025",
    translationGroup: "pll_692455025640c",
    cover: "/uploads/2025/11/Coffee-Bar-Project-–-Seeb-Muscat.webp",
    gallery: [
      "/uploads/2025/11/WhatsApp-Image-2025-11-19-at-01.12.49.jpeg",
      "/uploads/2025/11/photo_2025-11-13_20-11-44.webp",
    ],
  },
  {
    id: 3178,
    lang: "ar",
    title: "مشروع الخزانة (الكُلوزِت) – القرم، مسقط",
    slug: "مشروع-الخزانة-الكُلوزِت-القرم،-مسق",
    category: "الخزانة (الكُلوزِت)",
    location: "القرم، مسقط، عُمان",
    date: "November 20, 2025",
    translationGroup: "pll_69245554ea882",
    cover: "/uploads/2025/11/Closet-Project-–-Qurum-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-09-25.webp",
      "/uploads/2025/11/photo_2025-11-13_20-09-48.webp",
      "/uploads/2025/11/photo_2025-11-13_20-09-53.webp",
    ],
  },
  {
    id: 3179,
    lang: "ar",
    title: "ديكور غرفة الأولاد – مرتفعات بوشر، مسقط",
    slug: "ديكور-غرفة-الأولاد-مرتفعات-بوشر،-مس",
    category: "ديكور غرف الأولاد",
    location: "مرتفعات بوشر، مسقط، عُمان",
    date: "November 20, 2025",
    translationGroup: "pll_6924559c092c7",
    cover: "/uploads/2025/11/Boys-Room-Decoration-–-Bawshar-Heights-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-09-17.webp",
      "/uploads/2025/11/photo_2025-11-13_20-08-42.webp",
      "/uploads/2025/11/photo_2025-11-13_20-08-22.webp",
      "/uploads/2025/11/photo_2025-11-13_20-08-15.webp",
    ],
  },
  {
    id: 3180,
    lang: "ar",
    title: "مشروع الخزانة (الكُلوزِت) – مرتفعات بوشر، مسقط",
    slug: "مشروع-الخزانة-الكُلوزِت-مرتفعات-بو",
    category: "الخزانة (الكُلوزِت)",
    location: "مرتفعات بوشر، مسقط، عُمان",
    date: "November 20, 2025",
    translationGroup: "pll_692455e99d79b",
    cover: "/uploads/2025/11/Closet-Project2-–-Bawshar-Heights-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-07-56.webp",
      "/uploads/2025/11/photo_2025-11-13_20-08-02.webp",
      "/uploads/2025/11/photo_2025-11-13_20-08-08.webp",
    ],
  },
  {
    id: 3181,
    lang: "ar",
    title: "مشروع الخزانة (الكُلوزِت) – مرتفعات بوشر، مسقط",
    slug: "مشروع-الخزانة-الكُلوزِت-مرتفعات-بو-2",
    category: "الخزانة (الكُلوزِت)",
    location: "مرتفعات بوشر، مسقط، عُمان",
    date: "November 20, 2025",
    translationGroup: "pll_692456837faeb",
    cover: "/uploads/2025/11/Closet-Project-–-Bawshar-Heights-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-07-02.webp",
      "/uploads/2025/11/photo_2025-11-13_20-07-41.webp",
      "/uploads/2025/11/photo_2025-11-13_20-07-08.webp",
      "/uploads/2025/11/photo_2025-11-13_20-06-49.webp",
      "/uploads/2025/11/photo_2025-11-13_20-06-38.webp",
    ],
  },
  {
    id: 3182,
    lang: "ar",
    title: "ديكور جدار المدخل – مرتفعات بوشر، مسقط",
    slug: "ديكور-جدار-المدخل-مرتفعات-بوشر،-مسق",
    category: "ديكور جدار المدخل",
    location: "مرتفعات بوشر، مسقط، عُمان",
    date: "November 20, 2025",
    translationGroup: "pll_692457535f365",
    cover: "/uploads/2025/11/Entrance-Wall-Decoration-–-Bawshar-Heights-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-04-37.webp",
      "/uploads/2025/11/photo_2025-11-13_20-04-50.webp",
      "/uploads/2025/11/photo_2025-11-13_20-17-00.webp",
    ],
  },
  {
    id: 3183,
    lang: "ar",
    title: "مشروع الخزانة (الكُلوزِت) – الأنصب، مسقط",
    slug: "مشروع-الخزانة-الكُلوزِت-الأنصب،-مس",
    category: "الخزانة (الكُلوزِت)",
    location: "الأنصب، مسقط، عُمان",
    date: "November 20, 2025",
    translationGroup: "pll_692457d54ecd4",
    cover: "/uploads/2025/11/Modern-Closet-Project-–-Al-Ansab-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-02-52.webp",
      "/uploads/2025/11/photo_2025-11-13_20-03-00.webp",
      "/uploads/2025/11/photo_2025-11-13_20-03-04.webp",
      "/uploads/2025/11/photo_2025-11-13_20-03-50.webp",
      "/uploads/2025/11/photo_2025-11-13_20-03-08.webp",
    ],
  },
  {
    id: 3184,
    lang: "ar",
    title: "مشروع وحدة التلفاز – جبل السيفة، مسقط",
    slug: "مشروع-وحدة-التلفاز-جبل-السيفة،-مسقط",
    category: "وحدة التلفاز",
    location: "جبل السيفة، مسقط، عُمان",
    date: "November 20, 2025",
    translationGroup: "pll_6924588a351a6",
    cover: "/uploads/2025/11/TV-Stand-Project-–-Jabal-Al-Sifah-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-02-15.webp",
      "/uploads/2025/11/photo_2025-11-13_20-06-31.webp",
      "/uploads/2025/11/photo_2025-11-13_20-02-04.webp",
      "/uploads/2025/11/photo_2025-11-13_20-02-00.webp",
    ],
  },
  {
    id: 3185,
    lang: "ar",
    title: "مشروع الخزانة (الكُلوزِت) – فلج الشام، مسقط",
    slug: "مشروع-الخزانة-الكُلوزِت-فلج-الشام،",
    category: "الخزانة (الكُلوزِت)",
    location: "فلج الشام، مسقط، عُمان",
    date: "November 20, 2025",
    translationGroup: "pll_692459068858b",
    cover: "/uploads/2025/11/Closet-Project-–-Falaj-Ash-Sham-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-00-34.webp",
      "/uploads/2025/11/photo_2025-11-13_20-00-43.webp",
      "/uploads/2025/11/photo_2025-11-13_20-00-47.webp",
    ],
  },
  {
    id: 3186,
    lang: "ar",
    title: "مشروع الخزانة (الكُلوزِت) – بوشر، مسقط",
    slug: "مشروع-الخزانة-الكُلوزِت-بوشر،-مسقط",
    category: "الخزانة (الكُلوزِت)",
    location: "بوشر، مسقط، عُمان",
    date: "November 20, 2025",
    translationGroup: "pll_6924595fa5a51",
    cover: "/uploads/2025/11/Closet-Project-–-Bawshar-Muscat.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-00-09.webp",
      "/uploads/2025/11/photo_2025-11-13_20-01-24.webp",
      "/uploads/2025/11/photo_2025-11-13_20-01-32.webp",
      "/uploads/2025/11/photo_2025-11-13_20-01-36-1.webp",
    ],
  },
  {
    id: 3187,
    lang: "ar",
    title: "مشروع وحدة التلفاز – الخوض ٦، مسقط",
    slug: "مشروع-وحدة-التلفاز-الخوض-٦،-مسقط",
    category: "وحدة التلفاز",
    location: "الخوض ٦، مسقط، عُمان",
    date: "November 20, 2025",
    translationGroup: "pll_692459eabb6d9",
    cover: "/uploads/2025/11/cover-project2.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-18-11.webp",
      "/uploads/2025/11/photo_2025-11-13_20-17-37.webp",
      "/uploads/2025/11/photo_2025-11-13_20-18-38.webp",
    ],
  },
  {
    id: 3188,
    lang: "ar",
    title: "مشروع الخزانة (الكُلوزِت) – الخوض، مسقط",
    slug: "مشروع-الخزانة-الكُلوزِت-الخوض،-مسق",
    category: "الخزانة (الكُلوزِت)",
    location: "الخوض، مسقط، عُمان",
    date: "November 20, 2025",
    translationGroup: "pll_69245a4752663",
    cover: "/uploads/2025/11/cover-project1.webp",
    gallery: [
      "/uploads/2025/11/photo_2025-11-13_20-16-04.webp",
      "/uploads/2025/11/photo_2025-11-13_20-16-13.webp",
      "/uploads/2025/11/photo_2025-11-13_20-16-17.webp",
      "/uploads/2025/11/photo_2025-11-13_20-16-36.webp",
      "/uploads/2025/11/photo_2025-11-13_20-16-45.webp",
    ],
  },
];

const FA_META_BY_GROUP: Record<
  string,
  { title: string; slug: string; category: string; location: string }
> = {
  pll_69245a4752663: {
    title: "پروژه کلوزت – الخوض، مسقط",
    slug: "fa-closet-project-al-khoud-muscat",
    category: "کلوزت و کمد دیواری",
    location: "الخوض، مسقط، عمان",
  },
  pll_692459eabb6d9: {
    title: "پروژه تی‌وی وال – الخوض ۶، مسقط",
    slug: "fa-tv-stand-project-al-khoud-6-muscat",
    category: "تی‌وی وال و میز تلویزیون",
    location: "الخوض ۶، مسقط، عمان",
  },
  pll_6924595fa5a51: {
    title: "پروژه کلوزت – بوشر، مسقط",
    slug: "fa-closet-project-bawshar-muscat",
    category: "کلوزت و کمد دیواری",
    location: "بوشر، مسقط، عمان",
  },
  pll_692459068858b: {
    title: "پروژه کلوزت – فلج الشام، مسقط",
    slug: "fa-closet-project-falaj-ash-sham-muscat",
    category: "کلوزت و کمد دیواری",
    location: "فلج الشام، مسقط، عمان",
  },
  pll_6924588a351a6: {
    title: "پروژه تی‌وی وال – جبل السیفه، مسقط",
    slug: "fa-tv-stand-project-jabal-al-sifah-muscat",
    category: "تی‌وی وال و میز تلویزیون",
    location: "جبل السیفه، مسقط، عمان",
  },
  pll_692457d54ecd4: {
    title: "پروژه کلوزت – الانصب، مسقط",
    slug: "fa-closet-project-al-ansab-muscat",
    category: "کلوزت و کمد دیواری",
    location: "الانصب، مسقط، عمان",
  },
  pll_692457535f365: {
    title: "دکوراسیون دیوار ورودی – ارتفاعات بوشر، مسقط",
    slug: "fa-entrance-wall-decoration-bawshar-heights-muscat",
    category: "دکوراسیون دیوار ورودی",
    location: "ارتفاعات بوشر، مسقط، عمان",
  },
  pll_692456837faeb: {
    title: "پروژه کلوزت – ارتفاعات بوشر، مسقط",
    slug: "fa-closet-project-bawshar-heights-muscat",
    category: "کلوزت و کمد دیواری",
    location: "ارتفاعات بوشر، مسقط، عمان",
  },
  pll_692455e99d79b: {
    title: "پروژه کلوزت ۲ – ارتفاعات بوشر، مسقط",
    slug: "fa-closet-project-bawshar-heights-muscat-2",
    category: "کلوزت و کمد دیواری",
    location: "ارتفاعات بوشر، مسقط، عمان",
  },
  pll_6924559c092c7: {
    title: "دکوراسیون اتاق پسرانه – ارتفاعات بوشر، مسقط",
    slug: "fa-boys-room-decoration-bawshar-heights-muscat",
    category: "دکوراسیون اتاق پسرانه",
    location: "ارتفاعات بوشر، مسقط، عمان",
  },
  pll_69245554ea882: {
    title: "پروژه کلوزت – القرم، مسقط",
    slug: "fa-closet-project-qurum-muscat",
    category: "کلوزت و کمد دیواری",
    location: "القرم، مسقط، عمان",
  },
  pll_692455025640c: {
    title: "پروژه کافی‌بار – السیب، مسقط",
    slug: "fa-coffee-bar-project-seeb-muscat",
    category: "کافی‌بار خانگی",
    location: "السیب، مسقط، عمان",
  },
  pll_692454b086ae5: {
    title: "پروژه کابینت آشپزخانه – السیب، مسقط",
    slug: "fa-kitchen-cabinets-project-seeb-muscat",
    category: "کابینت آشپزخانه",
    location: "السیب، مسقط، عمان",
  },
  pll_69245466476e0: {
    title: "دکوراسیون اتاق دخترانه – الحیل شمالی، مسقط",
    slug: "fa-girls-room-decoration-al-hail-north-muscat",
    category: "دکوراسیون اتاق دخترانه",
    location: "الحیل شمالی، مسقط، عمان",
  },
  pll_692454016b210: {
    title: "پروژه کلوزت – مسقط هیلز، مسقط",
    slug: "fa-closet-project-muscat-hills-muscat",
    category: "کلوزت و کمد دیواری",
    location: "مسقط هیلز، مسقط، عمان",
  },
  pll_6924537be0afb: {
    title: "پروژه کلوزت – العذیبه، مسقط",
    slug: "fa-closet-project-azaiba-muscat",
    category: "کلوزت و کمد دیواری",
    location: "العذیبه، مسقط، عمان",
  },
  pll_6924530ae014b: {
    title: "پروژه اتاق لباس – العذیبه، مسقط",
    slug: "fa-dressing-room-project-azaiba-muscat",
    category: "اتاق لباس (واک‌این کلوزت)",
    location: "العذیبه، مسقط، عمان",
  },
  pll_692450fd99293: {
    title: "دکوراسیون دیوار ورودی – الانصب، مسقط",
    slug: "fa-entrance-wall-decoration-al-ansab-muscat",
    category: "دکوراسیون دیوار ورودی",
    location: "الانصب، مسقط، عمان",
  },
};

const DETAILS_BY_CATEGORY: Record<
  ProjectCategoryKey,
  {
    en: { summary: string; scope: string[]; materials: string[] };
    ar: { summary: string; scope: string[]; materials: string[] };
    fa: { summary: string; scope: string[]; materials: string[] };
  }
> = {
  closet: {
    en: {
      summary:
        "Custom closets designed for smart storage and modern aesthetics, bringing order and elegance to the bedroom with tailored internal layouts, soft-close hardware, and warm lighting.",
      scope: [
        "Laser measurement & 3D design approval before fabrication",
        "Custom-fitted floor-to-ceiling wardrobe manufacturing",
        "Smart internal drawers, hanging zones, and integrated lighting",
        "Clean on-site installation with warranty support",
      ],
      materials: ["MDF / Chipboard / Solid wood", "Aluminum profiles", "Tempered glass options", "European soft-close hardware"],
    },
    ar: {
      summary:
        "خزائن مخصّصة بتصميم ذكي للتخزين وبمظهر عصري، تضيف التنظيم والأناقة إلى غرفة النوم عبر توزيع داخلي مدروس وإكسسوارات ناعمة الإغلاق وإضاءة دافئة.",
      scope: [
        "رفع المقاسات بالليزر واعتماد التصميم ثلاثي الأبعاد قبل التصنيع",
        "تصنيع خزانة ممتدة حتى السقف حسب أبعاد الغرفة",
        "أدراج داخلية ذكية ومساحات تعليق وإضاءة مدمجة",
        "تركيب نظيف في الموقع مع ضمان شامل",
      ],
      materials: ["MDF وChipboard وخشب طبيعي", "بروفيلات ألمنيوم", "خيارات زجاج مقسى", "مفصلات وإكسسوارات ناعمة الإغلاق"],
    },
    fa: {
      summary:
        "کلوزت و کمد سفارشی طراحی‌شده برای ذخیره‌سازی هوشمند و زیبایی مدرن که نظم و شکوه را به اتاق‌خواب می‌آورد.",
      scope: [
        "اندازه‌گیری لیزری و تأیید طرح سه‌بعدی پیش از ساخت",
        "تولید کمد سفارشی متناسب با ابعاد دقیق فضا",
        "کشوهای هوشمند، رگال‌های کاربردی و نورپردازی یکپارچه",
        "نصب دقیق در محل همراه با گارانتی",
      ],
      materials: ["MDF / نئوپان / چوب طبیعی", "پروفیل آلومینیوم", "گزینه‌های شیشه سکوریت", "یراق‌آلات آرام‌بند اروپایی"],
    },
  },
  "tv-stand": {
    en: {
      summary:
        "Premium TV wall design using wood, marble, lighting, and decorative shelving to create a luxury focal point with ergonomic layout and clean cable management.",
      scope: [
        "3D focal wall elevation & lighting plan",
        "Wood and marble panel fabrication",
        "Concealed cable management & media console",
        "Turnkey installation & finishing",
      ],
      materials: ["Natural stone / marble panels", "Wood slats & matte lacquer", "Warm recessed LED strips", "Concealed hardware"],
    },
    ar: {
      summary:
        "تصميم فاخر لجدار التلفزيون باستخدام الخشب والرخام والإضاءة والرفوف الديكورية لابتكار نقطة محورية راقية مع إدارة مخفية للأسلاك.",
      scope: [
        "تصميم ثلاثي الأبعاد للواجهة وتوزيع الإضاءة",
        "تصنيع ألواح الخشب والرخام",
        "إدارة مخفية للأسلاك ووحدة سفلية أنيقة",
        "تركيب وتسليم متكامل",
      ],
      materials: ["ألواح حجر طبيعي ورخام", "شرائح خشب ولاكر مطفي", "شرائط إضاءة LED مخفية", "تمديدات وتجهيزات مخفية"],
    },
    fa: {
      summary:
        "طراحی لوکس دیوار تلویزیون با چوب، مرمر، نورپردازی و طبقات دکوراتیو برای خلق نقطه کانونی شیک با مدیریت مخفی کابل‌ها.",
      scope: [
        "طراحی سه‌بعدی نما و نقشه نورپردازی",
        "ساخت پنل‌های چوبی و سنگی",
        "سیم‌کشی کاملاً مخفی و کنسول مدرن",
        "نصب و تحویل کلید در دست",
      ],
      materials: ["سنگ طبیعی / پنل مرمر", "چوب شیاردار و لاکِر مات", "نور خطی LED مخفی", "یراق‌آلات مخفی"],
    },
  },
  "entrance-wall": {
    en: {
      summary:
        "Luxury entrance wall styling using mirrors, decorative wall panels, marble, wood, and linear lighting to create a warm and powerful first impression for guests.",
      scope: [
        "Entrance concept aligned with interior theme",
        "Decorative marble, mirror & wood wall paneling",
        "Linear accent lighting & floating console setup",
        "Precision on-site alignment & finishing",
      ],
      materials: ["Marble & stone cladding", "Decorative mirrors", "Wood paneling & trims", "Linear LED lighting"],
    },
    ar: {
      summary:
        "تصميم فاخر لجدار المدخل باستخدام المرايا وألواح الجدران والرخام والخشب والإضاءة الخطية لابتكار انطباع أول قوي وترحيبي للضيوف.",
      scope: [
        "تصميم يتناسق مع هوية الديكور الداخلي",
        "تنفيذ ألواح الرخام والمرايا والخشب",
        "إضاءة خطية وطاولة كونسول عائمة",
        "تركيب وتشطيب دقيق في الموقع",
      ],
      materials: ["رخام وتكسيات حجرية", "مرايا ديكورية", "ألواح وشرائح خشب", "إضاءة خطية LED"],
    },
    fa: {
      summary:
        "طراحی لوکس دیوار ورودی با آینه، پنل‌های دکوراتیو، مرمر، چوب و نور خطی برای ایجاد اولین جلوه ماندگار و گرم برای مهمانان.",
      scope: [
        "طراحی هماهنگ با هویت داخلی منزل",
        "اجرای پنل‌های مرمر، آینه و چوب",
        "نورپردازی خطی و کنسول معلق",
        "نصب و نازک‌کاری دقیق در محل",
      ],
      materials: ["مرمر و پوشش سنگی", "آینه‌های دکوراتیو", "پنل‌های چوبی", "نورپردازی خطی LED"],
    },
  },
  "kitchen-cabinets": {
    en: {
      summary:
        "Custom kitchen cabinets built for durability and efficiency, combining modern finishes, moisture-resistant materials, professional lighting, and intelligent storage solutions.",
      scope: [
        "Ergonomic kitchen layout & 3D approval",
        "Moisture-resistant cabinet fabrication",
        "Countertop, hardware & lighting integration",
        "Final turnkey installation & warranty",
      ],
      materials: ["Moisture-resistant MDF / PVC", "Natural stone / Corian", "Aluminum profiles", "Premium soft-close fittings"],
    },
    ar: {
      summary:
        "خزائن مطبخ مخصّصة، صُمّمت للمتانة والكفاءة، وتجمع بين اللمسات العصرية والمواد المقاومة للرطوبة وحلول التخزين الذكية والإضاءة الاحترافية.",
      scope: [
        "تخطيط عملي للمطبخ واعتماد تصميم 3D",
        "تصنيع خزائن مقاومة للرطوبة",
        "تركيب الأسطح والإكسسوارات والإضاءة",
        "تسليم نهائي مع ضمان الجودة",
      ],
      materials: ["MDF مقاوم للرطوبة وPVC", "حجر طبيعي أو Corian", "بروفيلات ألمنيوم", "مفصلات وسكك فاخرة"],
    },
    fa: {
      summary:
        "کابینت آشپزخانه سفارشی برای دوام و کارایی بالا، با متریال مقاوم در برابر رطوبت، نورپردازی حرفه‌ای و ذخیره‌سازی هوشمند.",
      scope: [
        "طراحی ارگونومیک و تأیید سه‌بعدی",
        "ساخت کابینت‌های مقاوم در برابر رطوبت",
        "نصب صفحه، یراق‌آلات و نورپردازی",
        "اجرای نهایی همراه با ضمانت",
      ],
      materials: ["MDF ضد رطوبت / PVC", "سنگ طبیعی / کورین", "پروفیل آلومینیوم", "یراق‌آلات آرام‌بند ممتاز"],
    },
  },
  "dressing-room": {
    en: {
      summary:
        "A luxurious dressing space featuring customized wardrobes, mirrors, and smart lighting, created for comfort, organization, and effortless daily living.",
      scope: [
        "Walk-in suite space planning & 3D preview",
        "Bespoke open and closed wardrobe bays",
        "Mirror wall & warm smart LED integration",
        "Complete installation & adjustment",
      ],
      materials: ["Premium wood veneers / MDF", "Bronze & clear mirrors", "Brushed aluminum frames", "Soft-close drawer systems"],
    },
    ar: {
      summary:
        "مساحة تبديل فاخرة تضمّ خزائن ومرايا وإضاءة مميّزة، مُصمَّمة لتوفير الراحة والتنظيم المثالي للحياة اليومية.",
      scope: [
        "تخطيط غرفة الملابس وعرض تصميم 3D",
        "تصنيع وحدات مفتوحة ومغلقة حسب الطلب",
        "تركيب مرايا وإضاءة LED ذكية",
        "تنفيذ نهائي وضبط كامل للمفصلات",
      ],
      materials: ["أخشاب وقشرة فاخرة وMDF", "مرايا برونزية وشفافة", "إطارات ألمنيوم مصقول", "أنظمة أدراج ناعمة الإغلاق"],
    },
    fa: {
      summary:
        "فضای اتاق لباس لوکس شامل کمدهای سفارشی، آینه‌ها و نورپردازی هوشمند برای آسایش و نظم کامل روزانه.",
      scope: [
        "طراحی پلان واک‌این کلوزت و پیش‌نمایش سه‌بعدی",
        "ساخت بخش‌های باز و بسته سفارشی",
        "نصب آینه قدی و نورپردازی هوشمند LED",
        "نصب و رگلاژ کامل نهایی",
      ],
      materials: ["چوب و روکش ممتاز / MDF", "آینه برنزی و شفاف", "فریم آلومینیوم برس‌خورده", "کشوهای آرام‌بند"],
    },
  },
  "coffee-bar": {
    en: {
      summary:
        "A stylish home coffee bar designed with decorative shelves, counters, and warm lighting to create a functional and elegant personal café corner.",
      scope: [
        "Dedicated café corner layout & 3D concept",
        "Counter, cabinetry & decorative shelving build",
        "Warm lighting & appliance outlet coordination",
        "Installation & detailing",
      ],
      materials: ["Wood & moisture-resistant laminates", "Stone / Corian countertop", "Decorative shelving & LED strips", "Quality hardware"],
    },
    ar: {
      summary:
        "ركن قهوة منزلي أنيق، مُصمَّم برفوف وأسطح عمل وإضاءة دافئة ليُشكّل زاوية قهوة عملية وفاخرة في المنزل.",
      scope: [
        "تخطيط زاوية القهوة وتصميم ثلاثي الأبعاد",
        "تصنيع الكاونتر والخزائن والرفوف الديكورية",
        "تنسيق الإضاءة ونقاط الأجهزة الكهربائية",
        "تركيب وتشطيب متقن",
      ],
      materials: ["خشب وخامات مقاومة للرطوبة", "سطح حجر أو Corian", "رفوف ديكورية وإضاءة LED", "إكسسوارات عالية الجودة"],
    },
    fa: {
      summary:
        "کافی‌بار خانگی شیک با قفسه‌های دکوراتیو، کانتر و نورپردازی گرم برای خلق گوشه کافه شخصی و لوکس در خانه.",
      scope: [
        "طراحی اختصاصی و رندر سه‌بعدی کافی‌بار",
        "ساخت کانتر، کابینت و طبقات دکوراتیو",
        "هماهنگی نورپردازی و پریز دستگاه‌ها",
        "نصب و نازک‌کاری نهایی",
      ],
      materials: ["چوب و متریال مقاوم در برابر رطوبت", "صفحه سنگ یا کورین", "طبقات دکوراتیو با LED", "یراق‌آلات باکیفیت"],
    },
  },
  "boys-room": {
    en: {
      summary:
        "A stylish and functional boys' room designed for comfort, creativity, and everyday living with smart layouts, modern colors, and customized furniture.",
      scope: [
        "Youth bedroom layout & 3D concept",
        "Customized bed, wardrobe & storage build",
        "Lighting & color theme coordination",
        "Turnkey installation",
      ],
      materials: ["MDF & solid wood finishes", "Durable modern paints", "Soft-close storage hardware", "Warm lighting fixtures"],
    },
    ar: {
      summary:
        "تصميم غرفة أولاد عصرية وعملية تجمع بين الراحة والإبداع والملاءمة للحياة اليومية عبر تخطيط ذكي وألوان حديثة وأثاث مخصّص.",
      scope: [
        "تخطيط غرفة النوم وتصميم 3D",
        "تصنيع السرير والخزانة ووحدات التخزين",
        "تنسيق الإضاءة ولوحة الألوان",
        "تنفيذ وتسليم جاهز",
      ],
      materials: ["MDF وخشب طبيعي", "دهانات حديثة عالية التحمل", "إكسسوارات تخزين ناعمة", "إنارة دافئة متناسقة"],
    },
    fa: {
      summary:
        "اتاق پسرانه شیک و کاربردی برای آسایش، خلاقیت و زندگی روزمره با چیدمان هوشمند، رنگ‌بندی مدرن و مبلمان سفارشی.",
      scope: [
        "طراحی پلان و رندر سه‌بعدی اتاق",
        "ساخت تخت، کمد و فضای ذخیره‌سازی",
        "هماهنگی نورپردازی و پالت رنگی",
        "اجرای کامل و تحویل",
      ],
      materials: ["MDF و چوب طبیعی", "رنگ‌های مدرن و بادوام", "یراق‌آلات آرام‌بند", "نورپردازی گرم"],
    },
  },
  "girls-room": {
    en: {
      summary:
        "A refined girls' bedroom featuring custom wall paneling, organized wardrobe storage, and an elegant vanity area tailored for comfort and modern aesthetics.",
      scope: [
        "Personalized bedroom concept & 3D render",
        "Custom headboard, vanity & wardrobe build",
        "Soft hidden lighting & mirror coordination",
        "Complete installation & finishing",
      ],
      materials: ["Premium matte MDF / wood", "Decorative mirrors", "Soft LED vanity lighting", "Quality fittings"],
    },
    ar: {
      summary:
        "غرفة بنات أنيقة تضم ألواح جدارية مخصّصة وخزائن منظمة وزاوية تسريحة فاخرة مصمّمة لتحقيق الراحة والجمال العصري.",
      scope: [
        "تصميم مخصّص للغرفة وعرض 3D",
        "تصنيع خلفية السرير والتسريحة والخزانة",
        "تنسيق الإضاءة المخفية والمرايا",
        "تركيب وتشطيب متكامل",
      ],
      materials: ["MDF مطفي وخشب فاخر", "مرايا ديكورية", "إضاءة LED ناعمة للتسريحة", "إكسسوارات متينة"],
    },
    fa: {
      summary:
        "اتاق دخترانه لطیف و مدرن با پنل‌بندی دیواری سفارشی، کمد منظم و میز آرایش شیک برای آرامش و زیبایی ماندگار.",
      scope: [
        "طراحی اختصاصی و رندر سه‌بعدی",
        "ساخت پشت‌تخت، میز آرایش و کمد",
        "هماهنگی نور مخفی و آینه‌ها",
        "نصب و تحویل نهایی",
      ],
      materials: ["MDF مات و چوب ممتاز", "آینه‌های دکوراتیو", "نورپردازی ملایم میز آرایش", "یراق‌آلات باکیفیت"],
    },
  },
};

/** Verified real photographs attached by the studio for all 6 featured Home page projects */
const COVER_OVERRIDE_BY_GROUP: Record<string, string> = {
  // Closet Project – Al Khoud (walnut corner wardrobe with smoked glass & LED strips)
  pll_69245a4752663: "/assets/aistudio/photo_2025-11-13_20-03-04_c44e7cb4.jpg",
  // TV Stand Project – Jabal Al Sifah (walnut media wall with backlit shelf ledges)
  pll_6924588a351a6: "/assets/aistudio/photo_2025-11-15_15-56-20_39119215.jpg",
  // Entrance Wall Decoration – Bawshar Heights (warm oak wall paneling)
  pll_692457535f365:
    "/assets/aistudio/minimalist-japanese-living-room_1375194-14081-3-498x1024_fd7958da.jpg",
  // Boys Room Decoration – Bawshar Heights (matte teal Spider-Man engraved closet & walnut desk)
  pll_6924559c092c7: "/assets/aistudio/photo_2025-11-15_15-48-22_905b156c.jpg",
  // Dressing Room Project – Azaiba (dark smoked glass wardrobe wall with LEDs & vanity)
  pll_6924530ae014b: "/assets/aistudio/photo_2025-11-15_15-27-08_6ee3a849.jpg",
  // Kitchen Cabinets Project – Seeb (studio kitchen showcase)
  pll_692454b086ae5: STUDIO_MEDIA.kitchenLuxury,
};

function toProject(raw: RawProjectRecord): Project {
  const categoryKey = mapCategoryKey(raw.category);
  const details = DETAILS_BY_CATEGORY[categoryKey][raw.lang];
  const overrideCover = COVER_OVERRIDE_BY_GROUP[raw.translationGroup];
  const coverImage = overrideCover ?? raw.cover;
  const galleryList = Array.from(new Set([coverImage, raw.cover, ...raw.gallery]));
  return {
    id: String(raw.id),
    translationGroup: raw.translationGroup,
    lang: raw.lang,
    slug: raw.slug,
    title: raw.title,
    categoryKey,
    category: raw.category,
    location: raw.location,
    completedDate: raw.date,
    featured: FEATURED_GROUPS.has(raw.translationGroup),
    summary: details.summary,
    scope: details.scope,
    materials: details.materials,
    coverImage,
    gallery: galleryList,
    videoEmbed: raw.videoEmbed?.trim() || undefined,
  };
}

const PERSIAN_RECORDS: Project[] = REAL_EN_AR_RECORDS.filter((r) => r.lang === "en").map(
  (enRec) => {
    const faMeta = FA_META_BY_GROUP[enRec.translationGroup];
    const categoryKey = mapCategoryKey(enRec.category);
    const details = DETAILS_BY_CATEGORY[categoryKey].fa;
    const overrideCover = COVER_OVERRIDE_BY_GROUP[enRec.translationGroup];
    const coverImage = overrideCover ?? enRec.cover;
    const galleryList = Array.from(new Set([coverImage, enRec.cover, ...enRec.gallery]));
    return {
      id: `${enRec.id}-fa`,
      translationGroup: enRec.translationGroup,
      lang: "fa",
      slug: faMeta?.slug ?? `fa-${enRec.slug}`,
      title: faMeta?.title ?? enRec.title,
      categoryKey,
      category: faMeta?.category ?? enRec.category,
      location: faMeta?.location ?? enRec.location,
      completedDate: enRec.date,
      featured: FEATURED_GROUPS.has(enRec.translationGroup),
      summary: details.summary,
      scope: details.scope,
      materials: details.materials,
      coverImage,
      gallery: galleryList,
      videoEmbed: enRec.videoEmbed?.trim() || undefined,
    };
  }
);

export const PROJECTS: Project[] = [...REAL_EN_AR_RECORDS.map(toProject), ...PERSIAN_RECORDS];

export function getProjectsByLang(lang: Language): Project[] {
  return PROJECTS.filter((p) => p.lang === lang);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getTranslatedProject(project: Project, targetLang: Language): Project | undefined {
  return PROJECTS.find(
    (p) => p.translationGroup === project.translationGroup && p.lang === targetLang
  );
}

export function getProjectByTranslationGroup(
  translationGroup: string,
  lang: Language
): Project | undefined {
  return PROJECTS.find((p) => p.translationGroup === translationGroup && p.lang === lang);
}

export function getCategoryCounts(lang: Language): Record<ProjectCategoryKey, number> {
  const counts: Record<ProjectCategoryKey, number> = {
    closet: 0,
    "tv-stand": 0,
    "entrance-wall": 0,
    "kitchen-cabinets": 0,
    "dressing-room": 0,
    "coffee-bar": 0,
    "boys-room": 0,
    "girls-room": 0,
  };
  for (const project of getProjectsByLang(lang)) {
    counts[project.categoryKey] += 1;
  }
  return counts;
}

export function getNeighborhoods(lang: Language): string[] {
  const seen = new Set<string>();
  for (const project of getProjectsByLang(lang)) {
    const area = project.location.split(/[,،]/)[0]?.trim();
    if (area) seen.add(area);
  }
  return Array.from(seen);
}

