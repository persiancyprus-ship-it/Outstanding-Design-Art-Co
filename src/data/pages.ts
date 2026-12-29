import { STUDIO_MEDIA } from "../assets";
import type { Language, PageContent, ServiceOffering } from "../types";

export interface CoFounder {
  id: string;
  enName: string;
  arName: string;
  faName: string;
  enRole: string;
  arRole: string;
  faRole: string;
  enBio: string;
  arBio: string;
  faBio: string;
  avatar: string;
}

export interface CoreValue {
  enTitle: string;
  arTitle: string;
  faTitle: string;
  enDescription: string;
  arDescription: string;
  faDescription: string;
}

export interface Testimonial {
  quote: Record<Language, string>;
  author: Record<Language, string>;
  role: Record<Language, string>;
}

export interface FaqItem {
  question: Record<Language, string>;
  answer: Record<Language, string>;
  listItems?: Record<Language, string[]>;
  afterList?: Record<Language, string>;
  confirmed?: boolean;
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: "dressing-rooms",
    categoryKey: "dressing-room",
    enTitle: "Dressing Rooms",
    arTitle: "غرف الملابس",
    faTitle: "اتاق لباس (واک‌این کلوزت)",
    enSummary:
      "Modern and luxurious dressing room design in Oman using premium materials and smart lighting to maximize elegance, storage, and functionality.",
    arSummary:
      "تصميم غرفة ملابس حديثة وفاخرة في عُمان باستخدام مواد عالية الجودة وإضاءة ذكية لزيادة الأناقة والتخزين والعملية.",
    faSummary:
      "طراحی اتاق لباس مدرن و لوکس در عمان با متریال درجه‌یک و نورپردازی هوشمند برای حداکثر زیبایی، نظم و کارایی.",
    enHighlights: [
      "Minimalist, modern or classic tailored layouts",
      "Smart lighting & integrated mirrors",
      "Comfort & daily organization focus",
    ],
    arHighlights: [
      "تخطيط مخصّص بنمط عصري أو بسيط أو كلاسيكي",
      "إضاءة ذكية ومرايا مدمجة",
      "تركيز على الراحة والتنظيم اليومي",
    ],
    faHighlights: [
      "چیدمان مینیمال، مدرن یا کلاسیک اختصاصی",
      "نورپردازی هوشمند و آینه‌های یکپارچه",
      "طراحی‌شده برای راحتی و نظم روزانه",
    ],
    previewImage: STUDIO_MEDIA.dressingSuite,
  },
  {
    id: "kitchen-cabinets",
    categoryKey: "kitchen-cabinets",
    enTitle: "Kitchen Cabinets",
    arTitle: "خزائن المطبخ",
    faTitle: "کابینت آشپزخانه",
    enSummary:
      "Modern and luxury kitchen interior design in Oman with ergonomic planning, moisture-resistant materials, and intelligent storage solutions.",
    arSummary:
      "تصميم داخلي عصري وفاخر للمطابخ في عُمان مع تخطيط عملي، مواد مقاومة للرطوبة، وحلول تخزين ذكية.",
    faSummary:
      "طراحی و اجرای کابینت آشپزخانه مدرن و لوکس در عمان با برنامه‌ریزی ارگونومیک، متریال مقاوم در برابر رطوبت و ذخیره‌سازی هوشمند.",
    enHighlights: [
      "Modern, minimal & classic luxury styles",
      "Moisture-resistant durable construction",
      "Professional task & ambient lighting",
    ],
    arHighlights: [
      "أساليب عصرية وبسيطة وكلاسيكية فاخرة",
      "مواد مقاومة للرطوبة ومتينة",
      "إضاءة احترافية وتخطيط عملي",
    ],
    faHighlights: [
      "سبک‌های مدرن، مینیمال و کلاسیک لوکس",
      "ساختار بادوام و مقاوم در برابر رطوبت",
      "نورپردازی حرفه‌ای و چیدمان کاربردی",
    ],
    previewImage: STUDIO_MEDIA.kitchenLuxury,
  },
  {
    id: "bespoke-closets",
    categoryKey: "closet",
    enTitle: "Custom Closets",
    arTitle: "الخزانة (كلوزِت)",
    faTitle: "کلوزت و کمد سفارشی",
    enSummary:
      "Discover custom closet and dressing room designs crafted to maximize storage, elevate organization, and add a touch of luxury to your home in Oman.",
    arSummary:
      "اكتشف تصاميم خزائن وغرف ملابس مخصّصة بعناية لزيادة مساحة التخزين، تحسين التنظيم، وإضافة لمسة من الفخامة إلى منزلك في عُمان.",
    faSummary:
      "طراحی کمد و کلوزت‌های سفارشی برای افزایش ظرفیت ذخیره‌سازی، ارتقای نظم و افزودن حس لوکس به خانه شما در عمان.",
    enHighlights: [
      "Maximized vertical & corner storage",
      "Premium materials & smart lighting",
      "Personalized internal compartments",
    ],
    arHighlights: [
      "أقصى استفادة من المساحات العمودية والزوايا",
      "مواد فاخرة وحلول إضاءة ذكية",
      "تقسيمات داخلية مخصّصة",
    ],
    faHighlights: [
      "بهره‌وری حداکثری از فضاهای عمودی و گوشه‌ها",
      "متریال ممتاز و نورپردازی هوشمند",
      "تقسیم‌بندی داخلی متناسب با نیاز شما",
    ],
    previewImage: STUDIO_MEDIA.closetLuxury,
  },
  {
    id: "tv-walls",
    categoryKey: "tv-stand",
    enTitle: "TV Wall Decoration",
    arTitle: "ديكور جدار التلفزيون",
    faTitle: "دکوراسیون تی‌وی وال",
    enSummary:
      "Premium TV wall design using wood, marble, lighting, and decorative shelving to create a luxury focal point for your living room or bedroom.",
    arSummary:
      "تصميم فاخر لجدار التلفزيون باستخدام الخشب والرخام والإضاءة والرفوف الديكورية لابتكار نقطة محورية راقية في غرفة المعيشة أو غرفة النوم.",
    faSummary:
      "طراحی لوکس دیوار تلویزیون با چوب، مرمر، نورپردازی و طبقات دکوراتیو برای خلق نقطه کانونی در نشیمن یا اتاق‌خواب.",
    enHighlights: [
      "Ergonomic layout & cable management",
      "Wood, marble & decorative shelving",
      "Clean modern media aesthetics",
    ],
    arHighlights: [
      "تخطيط مريح وإدارة مخفية للأسلاك",
      "الخشب والرخام والرفوف الديكورية",
      "لمسات عصرية لجدار وسائط مرتب",
    ],
    faHighlights: [
      "چیدمان ارگونومیک و مدیریت مخفی کابل",
      "ترکیب چوب، مرمر و قفسه‌های دکوراتیو",
      "ظاهری تمیز، مدرن و منظم",
    ],
    previewImage: STUDIO_MEDIA.tvWall,
  },
  {
    id: "entrance-walls",
    categoryKey: "entrance-wall",
    enTitle: "Entrance Wall Decoration",
    arTitle: "ديكور جدار المدخل",
    faTitle: "دکوراسیون دیوار ورودی",
    enSummary:
      "Luxury entrance wall styling using mirrors, wall panels, marble, wood, and linear lighting to create a powerful first impression for guests.",
    arSummary:
      "تصميم فاخر لجدار المدخل باستخدام المرايا، ألواح الجدران، الرخام، الخشب والإضاءة الخطية لابتكار انطباع أول قوي للضيوف.",
    faSummary:
      "طراحی لوکس دیوار ورودی با آینه، پنل‌های دیواری، مرمر، چوب و نور خطی برای ایجاد اولین جلوه ماندگار.",
    enHighlights: [
      "Mirrors, marble & linear LED lighting",
      "Aligned with full interior theme",
      "Enhances visual identity & home value",
    ],
    arHighlights: [
      "مرايا ورخام وإضاءة خطية LED",
      "متناسق مع هوية الديكور الداخلي بالكامل",
      "يعزّز الجاذبية البصرية وقيمة المنزل",
    ],
    faHighlights: [
      "آینه، مرمر و نورپردازی خطی LED",
      "هماهنگ با سبک کلی فضای داخلی",
      "افزایش هویت بصری و ارزش ملک",
    ],
    previewImage: STUDIO_MEDIA.entranceLuxury,
  },
  {
    id: "coffee-bars",
    categoryKey: "coffee-bar",
    enTitle: "Coffee Bar & Pantry Setup",
    arTitle: "ديكور ركن القهوة والبانتري",
    faTitle: "کافی‌بار و پنتری آشپزخانه",
    enSummary:
      "Custom home coffee bar design in modern, industrial, or minimal styles paired with smart pantry layout and efficient kitchen organization.",
    arSummary:
      "تصميم بار قهوة منزلي مخصّص بأسلوب عصري أو بسيط مع تخطيط وتنظيم ذكي للبانتري لضمان أفضل استغلال للمساحات.",
    faSummary:
      "طراحی کافی‌بار خانگی اختصاصی در سبک مدرن یا مینیمال در کنار ساماندهی هوشمند پنتری برای بهترین استفاده از فضا.",
    enHighlights: [
      "Decorative shelves & custom counters",
      "High-quality pantry storage & lighting",
      "Warm personal café corner at home or office",
    ],
    arHighlights: [
      "رفوف ديكورية وتصميم كاونتر مخصّص",
      "تنظيم عالي الجودة للبانتري مع إضاءة",
      "زاوية مقهى دافئة في المنزل أو المكتب",
    ],
    faHighlights: [
      "قفسه‌های دکوراتیو و کانتر سفارشی",
      "ذخیره‌سازی منظم و نورپردازی پنتری",
      "گوشه کافه دنج در خانه یا محل کار",
    ],
    previewImage: STUDIO_MEDIA.coffeeBarLuxury,
  },
  {
    id: "kids-rooms",
    categoryKey: "boys-room",
    enTitle: "Girls & Boys Room Decoration",
    arTitle: "ديكور غرف البنات والأولاد",
    faTitle: "دکوراسیون اتاق دخترانه و پسرانه",
    enSummary:
      "Thoughtfully designed rooms for both boys and girls featuring modern storage, smart layouts, makeup vanity corners, and personalized style.",
    arSummary:
      "مساحات مصمّمة بعناية للبنات والأولاد تضمّ تخزينًا عصريًا وتخطيطات ذكية وطاولات مكياج مضاءة ولمسات تعكس شخصية الطفل.",
    faSummary:
      "اتاق‌هایی طراحی‌شده با دقت برای دختران و پسران با کمدهای مدرن، چیدمان هوشمند، میز آرایش نورپردازی‌شده و سبک شخصی.",
    enHighlights: [
      "Personalized colors & smart layouts",
      "Hollywood-lit vanity options",
      "Customized furniture built for daily living",
    ],
    arHighlights: [
      "ألوان مخصّصة وتخطيطات ذكية",
      "خيارات تسريحة بإضاءة هوليوودية",
      "أثاث مخصّص يلائم الحياة اليومية",
    ],
    faHighlights: [
      "رنگ‌بندی شخصی‌سازی‌شده و چیدمان هوشمند",
      "امکان اجرای میز آرایش با نور هالیوودی",
      "مبلمان سفارشی مناسب زندگی روزمره",
    ],
    previewImage: STUDIO_MEDIA.boysRoom,
  },
  {
    id: "beds-headboards",
    enTitle: "Bed and Headboard Decoration",
    arTitle: "ديكور السرير ولوح الرأس",
    faTitle: "تخت و تاج تخت",
    enSummary:
      "Exclusive bed and headboard decoration using feature wall panels, hidden lighting, luxury fabrics, and textures to create a calm, hotel-style bedroom.",
    arSummary:
      "ديكور حصري للسرير ولوح الرأس باستخدام ألواح الجدار المميّزة والإضاءة المخفية والأقمشة الفاخرة لابتكار غرفة نوم هادئة بطابع الفنادق.",
    faSummary:
      "طراحی اختصاصی تخت و تاج تخت با پنل‌های دیواری، نور مخفی، پارچه‌های لوکس و بافت‌های آرامش‌بخش با حال‌وهوای هتلی.",
    enHighlights: [
      "Hotel-style feature wall panels",
      "Hidden warm ambient lighting",
      "Color, material & concept coordination",
    ],
    arHighlights: [
      "ألواح جدارية فاخرة بطابع الفنادق",
      "إضاءة مخفية دافئة ومريحة",
      "تنسيق الألوان والمواد والمفهوم",
    ],
    faHighlights: [
      "پنل‌های دیواری لوکس به سبک هتل",
      "نورپردازی مخفی گرم و آرام",
      "هماهنگی کامل رنگ، بافت و کانسپت",
    ],
    previewImage: STUDIO_MEDIA.girlsRoom,
  },
  {
    id: "home-libraries",
    enTitle: "Bookshelf and Home Library",
    arTitle: "رفوف الكتب والمكتبات المنزلية",
    faTitle: "کتابخانه خانگی",
    enSummary:
      "Customized bookshelf and decorative wall shelving designed with wood, marble, and premium finishes for living rooms, offices, and Majlis.",
    arSummary:
      "رفوف كتب مخصّصة ورفوف حائط ديكورية مصممة باستخدام الخشب والرخام والتشطيبات الفاخرة لتناسب غرف المعيشة والمكاتب والمجالس.",
    faSummary:
      "طراحی و ساخت کتابخانه و قفسه‌های دکوراتیو دیواری با چوب، مرمر و پرداخت‌های ممتاز برای نشیمن، دفتر کار و مجلس.",
    enHighlights: [
      "Minimal, modern & illuminated concepts",
      "Wood & marble architectural finishes",
      "Inspiring & functional reading spaces",
    ],
    arHighlights: [
      "تصاميم بسيطة وعصرية ومضاءة",
      "تشطيبات خشب ورخام فاخرة",
      "مساحة قراءة ملهمة وعملية",
    ],
    faHighlights: [
      "طرح‌های مینیمال، مدرن و نورپردازی‌شده",
      "ترکیب چوب و مرمر معماری",
      "فضای مطالعه الهام‌بخش و کاربردی",
    ],
    previewImage: STUDIO_MEDIA.craftDetail,
  },
  {
    id: "bathroom-interior",
    enTitle: "Bathroom Interior",
    arTitle: "ديكور الحمامات الداخلية",
    faTitle: "دکوراسیون حمام",
    enSummary:
      "Spa-inspired bathroom interior design using moisture-resistant stone vanities, backlit mirrors, brushed brass fittings, and serene indirect lighting.",
    arSummary:
      "تصميم حمامات فاخرة بأسلوب المنتجعات مع مغاسل حجرية مقاومة للرطوبة، ومرايا مضاءة، وإكسسوارات نحاسية مصقولة وإضاءة غير مباشرة هادئة.",
    faSummary:
      "طراحی داخلی حمام و سرویس بهداشتی لوکس با روشویی سنگی مقاوم در برابر رطوبت، آینه‌های نورپردازی‌شده، یراق‌آلات برنجی مات و نور غیرمستقیم آرامش‌بخش.",
    enHighlights: [
      "Moisture-resistant vanities & wall finishes",
      "Backlit mirrors & architectural stone accents",
      "Calm spa-grade spatial planning",
    ],
    arHighlights: [
      "مغاسل وتشطيبات جدارية مقاومة للرطوبة",
      "مرايا مضاءة وتفاصيل حجرية معمارية",
      "تخطيط هادئ بأسلوب المنتجعات الفاخرة",
    ],
    faHighlights: [
      "روشویی و پوشش دیواری مقاوم در برابر رطوبت",
      "آینه‌های بک‌لایت و جزئیات سنگی معماری",
      "برنامه‌ریزی فضایی آرام و لوکس",
    ],
    previewImage: STUDIO_MEDIA.kitchenLuxury,
  },
  {
    id: "ceiling-design",
    enTitle: "Ceiling Design",
    arTitle: "تصميم الأسقف",
    faTitle: "طراحی سقف",
    enSummary:
      "Modern gypsum board and architectural ceiling designs integrating concealed LED coves, linear light channels, and warm wooden slat accents.",
    arSummary:
      "تصاميم أسقف حديثة بالجبس بورد والخطوط المعمارية مع إضاءة LED مخفية وقنوات إضاءة خطية وتفاصيل خشبية دافئة.",
    faSummary:
      "طراحی سقف‌های مدرن کناف و معماری با نور مخفی LED، لاینرهای نوری دقیق و المان‌های گرم چوبی متناسب با ارتفاع فضا.",
    enHighlights: [
      "Sculpted gypsum boards & shadow gaps",
      "Hidden warm LED coves & linear channels",
      "Coordinated wood & acoustic ceiling details",
    ],
    arHighlights: [
      "جبس بورد معماري مع فواصل ظل دقيقة",
      "إضاءة LED مخفية دافئة وقنوات خطية",
      "تفاصيل خشبية متناسقة مع ديكور الغرفة",
    ],
    faHighlights: [
      "سقف کناف معماری با شیارهای سایه‌دار دقیق",
      "نور مخفی گرم LED و کانال‌های نوری خطی",
      "ترکیب هماهنگ المان‌های چوبی با دکور فضا",
    ],
    previewImage: STUDIO_MEDIA.heroMuscatSunset,
  },
  {
    id: "majlis-styling",
    enTitle: "Majlis & Living Rooms",
    arTitle: "ديكور المجالس والصالات",
    faTitle: "دکوراسیون مجلس و نشیمن",
    enSummary:
      "Luxury Arabic Majlis and contemporary living room decoration balancing warm hospitality, custom wall paneling, and curated ambient lighting.",
    arSummary:
      "ديكور فاخر للمجالس العربية والصالات العصرية يجمع بين أصالة الضيافة، والتكسيات الجدارية المخصّصة، والإضاءة المحيطية المدروسة.",
    faSummary:
      "دکوراسیون لوکس مجلس عربی و فضاهای نشیمن مدرن با ترکیب اصالت پذیرایی، دیوارکوب‌های سفارشی و نورپردازی محیطی متعادل.",
    enHighlights: [
      "Arabic Majlis hospitality styling",
      "Bespoke feature walls & display niches",
      "Balanced seating flow & warm lighting",
    ],
    arHighlights: [
      "ضيافة عربية أصيلة بأناقة عصرية",
      "جدران مميزة وتجاويف عرض مخصّصة",
      "توزيع متوازن للجلسات وإضاءة دافئة",
    ],
    faHighlights: [
      "سبک پذیرایی اصیل با ظرافت مدرن",
      "دیوارهای شاخص و شلف‌های سفارشی",
      "چیدمان متعادل مبلمان و نورپردازی گرم",
    ],
    previewImage: STUDIO_MEDIA.tvWall,
  },
];

export const WHY_CHOOSE_US: Record<Language, string[]> = {
  en: [
    "8 Years of Hands-On Experience in Oman",
    "Full Execution, Not Just Design",
    "High-Grade Materials and Premium Hardware",
    "On-Time Delivery With Clear Scheduling",
    "3D Design Before Execution",
    "Real Warranty & After-Installation Support",
    "Attention to Detail in Every Step",
  ],
  ar: [
    "٨ سنوات من الخبرة العملية في عُمان",
    "تنفيذ متكامل، وليس تصميمًا فقط",
    "مواد عالية الجودة ومعدات فاخرة",
    "تسليم في الوقت المحدد مع جدول زمني واضح",
    "تصميم ثلاثي الأبعاد قبل التنفيذ",
    "ضمان حقيقي ودعم ما بعد التركيب",
    "الاهتمام بأدق التفاصيل في كل خطوة",
  ],
  fa: [
    "۸ سال تجربه عملی در عمان",
    "اجرای کامل، نه فقط طراحی",
    "متریال درجه‌یک و یراق‌آلات ممتاز",
    "تحویل به‌موقع با زمان‌بندی شفاف",
    "ارائه طرح سه‌بعدی پیش از اجرا",
    "ضمانت واقعی و پشتیبانی پس از نصب",
    "توجه به جزئیات در تمامی مراحل",
  ],
};

export const CO_FOUNDERS: CoFounder[] = [
  {
    id: "hossein",
    enName: "Hossein Mohammadi",
    arName: "حسين محمدي",
    faName: "حسین محمدی",
    enRole: "Co-Founder & Lead Interior Architect",
    arRole: "شريك مؤسس ومصمم داخلي رئيسي",
    faRole: "هم‌بنیان‌گذار و طراح ارشد داخلی",
    enBio:
      "Over 15 years of experience in interior decoration — including 8 years working in Oman and the Netherlands, and 7 years completing interior design and renovation projects across Iran and Dubai.",
    arBio:
      "أكثر من 15 عامًا من الخبرة في مجال الديكور الداخلي، تشمل 8 سنوات في عُمان وهولندا، و7 سنوات في تنفيذ مشاريع التصميم الداخلي والتجديد في إيران ودبي.",
    faBio:
      "بیش از ۱۵ سال تجربه در دکوراسیون داخلی — شامل ۸ سال فعالیت در عمان و هلند و ۷ سال اجرای پروژه‌های طراحی داخلی و بازسازی در ایران و دبی.",
    avatar: STUDIO_MEDIA.founderHossein,
  },
  {
    id: "younes",
    enName: "Younes Younesi",
    arName: "يونس يونسي",
    faName: "یونس یونسی",
    enRole: "Co-Founder & Renovation Director",
    arRole: "شريك مؤسس ومدير التنفيذ والتجديد",
    faRole: "هم‌بنیان‌گذار و مدیر اجرا و بازسازی",
    enBio:
      "18 years of experience in interior decoration and building renovation — including 10 years of projects in Iran and 8 years of international experience in Oman and Dubai.",
    arBio:
      "18 عامًا من الخبرة في مجال الديكور الداخلي وتجديد المباني، تشمل 10 سنوات من المشاريع في إيران و8 سنوات من الخبرة الدولية في عُمان ودبي.",
    faBio:
      "۱۸ سال تجربه در دکوراسیون داخلی و بازسازی ساختمان — شامل ۱۰ سال پروژه در ایران و ۸ سال تجربه بین‌المللی در عمان و دبی.",
    avatar: STUDIO_MEDIA.founderYounes,
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    enTitle: "Commitment to Quality",
    arTitle: "الالتزام بالجودة",
    faTitle: "تعهد به کیفیت",
    enDescription:
      "We prioritize exceptional craftsmanship and high-quality standards in every phase of design and execution, ensuring durable, elegant, and functional interior solutions that exceed client expectations.",
    arDescription:
      "نولي اهتمامًا كبيرًا للحِرفية العالية ومعايير الجودة الممتازة في جميع مراحل التصميم والتنفيذ، لضمان حلول داخلية متينة وراقية وعملية تتجاوز توقعات العملاء.",
    faDescription:
      "در تمام مراحل طراحی و اجرا، کیفیت ساخت و استانداردهای ممتاز را در اولویت قرار می‌دهیم تا فضاهایی بادوام، شیک و فراتر از انتظار ارائه دهیم.",
  },
  {
    enTitle: "Innovation & Creative Excellence",
    arTitle: "الابتكار والتميّز الإبداعي",
    faTitle: "نوآوری و تعالی خلاقانه",
    enDescription:
      "We push creative boundaries through modern design thinking, advanced tools, and unique artistic vision to deliver spaces that inspire, elevate, and stand out.",
    arDescription:
      "نؤمن بتخطّي الحدود الإبداعية من خلال التفكير التصميمي الحديث والأدوات المتقدمة والرؤية الفنية الفريدة، لنقدّم مساحات ملهمة ومتميزة.",
    faDescription:
      "با تفکر طراحی مدرن، ابزارهای پیشرفته و دیدگاه هنری منحصربه‌فرد، فضاهایی الهام‌بخش و متمایز خلق می‌کنیم.",
  },
  {
    enTitle: "Client-Centered Approach",
    arTitle: "نهج يركّز على العميل",
    faTitle: "رویکرد مشتری‌محور",
    enDescription:
      "Our process is built on transparent communication, personalized solutions, and understanding our clients' needs, lifestyle, and brand identity.",
    arDescription:
      "تعتمد منهجيتنا على التواصل الشفّاف والحلول المخصّصة وفهم احتياجات عملائنا وأسلوب حياتهم لابتكار بيئات ذات معنى.",
    faDescription:
      "فرآیند ما بر ارتباط شفاف، راهکارهای اختصاصی و درک دقیق نیازها و سبک زندگی مشتریان بنا شده است.",
  },
  {
    enTitle: "Smart & Functional Design",
    arTitle: "تصميم ذكي ووظيفي",
    faTitle: "طراحی هوشمند و کاربردی",
    enDescription:
      "We create spaces that combine beauty, comfort, ergonomics, and technology to enhance lifestyle, workflow, and well-being.",
    arDescription:
      "نبتكر مساحات تجمع بين الجمال والراحة وعلم بيئة العمل والتكنولوجيا لتعزيز أسلوب الحياة وتحسين الرفاهية.",
    faDescription:
      "فضاهایی می‌آفرینیم که زیبایی، آسایش، ارگونومی و فناوری را برای ارتقای کیفیت زندگی ترکیب می‌کنند.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: {
      en: "Working with Outstanding Design Art was a genuinely positive experience. They listened carefully to our ideas, communicated clearly throughout the process, and delivered a final design that felt both thoughtful and professional.",
      ar: "كانت تجربتنا مع فن التصميم المتميّز إيجابية حقًا. استمعوا بعناية لأفكارنا وتواصلوا بوضوح طوال مراحل العمل وسلّموا تصميمًا مدروسًا واحترافيًا.",
      fa: "همکاری با هنر طراحی متمایز تجربه‌ای واقعاً مثبت بود. با دقت به ایده‌های ما گوش دادند، شفاف اطلاع‌رسانی کردند و طرح نهایی را حرفه‌ای و دقیق تحویل دادند.",
    },
    author: {
      en: "Ahmed Al-Khalidi",
      ar: "أحمد الخالدي",
      fa: "احمد الخالدی",
    },
    role: {
      en: "Muscat Client",
      ar: "عميل في مسقط",
      fa: "مشتری در مسقط",
    },
  },
  {
    quote: {
      en: "From the first meeting to the final delivery, everything was handled smoothly. The team understood our vision well and translated it into a clean, modern design that truly represents us.",
      ar: "من الاجتماع الأول حتى التسليم النهائي سارت الأمور بسلاسة تامة. فهم الفريق رؤيتنا جيدًا وحوّلها إلى تصميم عصري ونظيف يعبّر عنا.",
      fa: "از اولین جلسه تا تحویل نهایی همه‌چیز بسیار روان پیش رفت. تیم دیدگاه ما را کاملاً درک کرد و به طرحی تمیز و مدرن تبدیل نمود.",
    },
    author: {
      en: "Villa Owner",
      ar: "مالك فيلا",
      fa: "مالک ویلا",
    },
    role: {
      en: "Bawshar Heights",
      ar: "مرتفعات بوشر",
      fa: "ارتفاعات بوشر",
    },
  },
  {
    quote: {
      en: "We were impressed not only by the creativity, but also by the level of organization and commitment. Deadlines were respected, feedback was taken seriously, and the end result exceeded our expectations.",
      ar: "أعجبنا ليس فقط بالإبداع، بل أيضًا بمستوى التنظيم والالتزام. تم احترام المواعيد النهائية وجاءت النتيجة النهائية فوق توقعاتنا.",
      fa: "نه تنها از خلاقیت، بلکه از نظم و تعهد تیم شگفت‌زده شدیم. زمان‌بندی به‌دقت رعایت شد و نتیجه نهایی فراتر از انتظارمان بود.",
    },
    author: {
      en: "Private Residence",
      ar: "مسكن خاص",
      fa: "پروژه مسکونی خصوصی",
    },
    role: {
      en: "Al Khoud, Muscat",
      ar: "الخوض، مسقط",
      fa: "الخوض، مسقط",
    },
  },
];

export const FAQS: FaqItem[] = [
  {
    confirmed: true,
    question: {
      en: "How is the project cost calculated?",
      ar: "كيف يتم حساب تكلفة المشروع؟",
      fa: "هزینه پروژه چگونه محاسبه می‌شود؟",
    },
    answer: {
      en: "The cost is determined based on:",
      ar: "تُحدَّد التكلفة بناءً على:",
      fa: "هزینه بر اساس موارد زیر تعیین می‌شود:",
    },
    listItems: {
      en: [
        "The size and scope of work",
        "The materials selected",
        "The complexity of the design",
      ],
      ar: [
        "مساحة المشروع ونطاق العمل",
        "المواد المُختارة",
        "درجة تعقيد التصميم",
      ],
      fa: [
        "متراژ و محدوده کار",
        "متریال انتخابی",
        "پیچیدگی طراحی",
      ],
    },
    afterList: {
      en: "After the site visit, we provide a transparent and detailed quotation.",
      ar: "وبعد زيارة الموقع نقدّم عرض سعر واضحًا ومفصّلًا.",
      fa: "پس از بازدید از محل، پیش‌فاکتور شفاف و دقیق ارائه می‌گردد.",
    },
  },
  {
    confirmed: false,
    question: {
      en: "How long does a typical project take?",
      ar: "كم يستغرق تنفيذ المشروع عادةً؟",
      fa: "زمان اجرای معمول یک پروژه چقدر است؟",
    },
    answer: {
      en: "Small projects usually take 7 to 14 working days, while full renovation projects take 30 to 45 working days. We provide a clear schedule after finalizing the design.",
      ar: "تستغرق المشاريع الصغيرة عادةً من 7 إلى 14 يوم عمل، بينما تستغرق مشاريع التجديد الكاملة من 30 إلى 45 يوم عمل مع جدول زمني واضح.",
      fa: "پروژه‌های کوچک معمولاً ۷ تا ۱۴ روز کاری و بازسازی‌های کامل ۳۰ تا ۴۵ روز کاری زمان می‌برند و پس از تأیید طرح، زمان‌بندی دقیق ارائه می‌شود.",
    },
  },
  {
    confirmed: false,
    question: {
      en: "Do you provide 3D designs before starting the project?",
      ar: "هل تقدّمون تصاميم ثلاثية الأبعاد قبل بدء المشروع؟",
      fa: "آیا پیش از شروع اجرا طرح سه‌بعدی ارائه می‌دهید؟",
    },
    answer: {
      en: "Yes. We provide a detailed 3D design before execution, allowing clients to visualize the final layout, materials, colors, and finishes before giving approval.",
      ar: "نعم. نقدّم تصميمًا ثلاثي الأبعاد مفصّلًا قبل التنفيذ، مما يتيح للعميل رؤية التخطيط النهائي والمواد والألوان والتشطيبات قبل اعتماد التصميم.",
      fa: "بله. پیش از اجرا طراحی سه‌بعدی کامل ارائه می‌شود تا چیدمان نهایی، متریال، رنگ‌ها و جزئیات را قبل از تأیید مشاهده کنید.",
    },
  },
  {
    confirmed: false,
    question: {
      en: "Can I choose the materials for my project?",
      ar: "هل يمكنني اختيار المواد لمشروعي؟",
      fa: "آیا می‌توانم متریال پروژه را خودم انتخاب کنم؟",
    },
    answer: {
      en: "Absolutely. We offer options from budget-friendly to premium including MDF, chipboard, PVC, solid wood, aluminum profiles, natural stone, and Corian.",
      ar: "بالتأكيد. نقدّم خيارات متنوعة تشمل MDF وChipboard وPVC والخشب الطبيعي وبروفيلات الألمنيوم والحجر الطبيعي وCorian.",
      fa: "قطعاً. طیف کاملی از متریال اقتصادی تا لوکس شامل MDF، نئوپان، PVC، چوب طبیعی، پروفیل آلومینیوم، سنگ طبیعی و کورین در دسترس است.",
    },
  },
  {
    confirmed: false,
    question: {
      en: "Do your projects come with a warranty?",
      ar: "هل تتضمّن مشاريعكم ضمانًا؟",
      fa: "آیا پروژه‌های شما شامل گارانتی هستند؟",
    },
    answer: {
      en: "Yes. All our projects include a quality guarantee and post-installation support covering hardware, fittings, paint, joints, and structural durability.",
      ar: "نعم. جميع مشاريعنا تشمل ضمان جودة ودعمًا بعد التركيب يغطي المعدات والوصلات والدهان والفواصل والمتانة الهيكلية.",
      fa: "بله. تمام پروژه‌ها دارای ضمانت کیفیت و پشتیبانی پس از نصب برای یراق‌آلات، اتصالات، رنگ و دوام سازه هستند.",
    },
  },
  {
    confirmed: false,
    question: {
      en: "Do you handle all stages of the project?",
      ar: "هل تتولّون جميع مراحل المشروع؟",
      fa: "آیا تمام مراحل پروژه را انجام می‌دهید؟",
    },
    answer: {
      en: "Yes. We manage measurements, design, production, installation, ceiling works, flooring, painting, and final delivery — ensuring consistent quality with one dedicated team.",
      ar: "نعم. ندير العملية كاملة من القياسات والتصميم والتصنيع والتركيب وأعمال الأسقف والأرضيات والدهان حتى التسليم النهائي.",
      fa: "بله. تمامی مراحل شامل اندازه‌گیری، طراحی، تولید، نصب، سقف، کف، نقاشی و تحویل نهایی را با یک تیم واحد مدیریت می‌کنیم.",
    },
  },
];

export const ABOUT_PAGES: Record<Language, PageContent> = {
  en: {
    title: "About Us | Outstanding Design Art",
    subtitle: "Interior Design Studio in Muscat, Sultanate of Oman — Since 2017",
    intro:
      "Based in Muscat, Oman since 2017, we are a professional interior design and fit-out company delivering high-quality and innovative interior solutions across Oman.",
    sections: [
      {
        heading: "Experience Across the Oman Market",
        paragraphs: [
          "With strong experience and a deep understanding of the Oman interior design market, we provide custom design, execution, and turnkey services tailored to each client's needs to ensure exceptional results and long-term satisfaction.",
          "Our expert team combines creativity, technical knowledge, and industry best practices to deliver luxury, modern, and functional interior spaces from concept to completion.",
        ],
      },
      {
        heading: "Trusted Relationships Built on Detail",
        paragraphs: [
          "By focusing on premium design quality, personalized service, and attention to detail, we build trusted and long-lasting relationships with our clients throughout Oman.",
        ],
        bullets: [
          "Custom 3D design & transparent quotations",
          "Turnkey execution from measurements to final delivery",
          "Premium materials suited to Muscat's climate",
          "Real warranty & post-installation support",
        ],
      },
    ],
  },
  ar: {
    title: "من نحن | فن التصميم المتميّز",
    subtitle: "استوديو للتصميم الداخلي في مسقط، سلطنة عُمان — منذ عام 2017",
    intro:
      "منذ عام 2017، تتخذ شركتنا مقرها في مسقط، عُمان كشركة محترفة في التصميم الداخلي وأعمال الفت آوت، تقدّم حلولاً داخلية عالية الجودة ومبتكرة في مختلف أنحاء السلطنة.",
    sections: [
      {
        heading: "خبرة عميقة في سوق التصميم الداخلي بعُمان",
        paragraphs: [
          "نمتلك خبرة قوية وفهماً عميقاً لسوق التصميم الداخلي في عُمان، مما يتيح لنا توفير خدمات تصميم وتنفيذ وتسليم جاهز (Turnkey) مخصّصة حسب احتياجات كل عميل، لضمان نتائج استثنائية ورضا طويل الأمد.",
          "يجمع فريقنا الخبير بين الإبداع والمعرفة التقنية وأفضل الممارسات في هذا القطاع، لنقدّم مساحات داخلية فاخرة وعصرية وعملية، بدءًا من الفكرة وحتى مرحلة الإكمال النهائي.",
        ],
      },
      {
        heading: "علاقات موثوقة مبنية على أدق التفاصيل",
        paragraphs: [
          "من خلال تركيزنا على الجودة العالية في التصميم، والخدمة المخصّصة، والاهتمام بأدق التفاصيل، نبني علاقات موثوقة وطويلة الأمد مع عملائنا في مختلف أنحاء عُمان.",
        ],
        bullets: [
          "تصميم ثلاثي الأبعاد مخصّص وعروض أسعار واضحة",
          "تنفيذ متكامل من القياسات حتى التسليم النهائي",
          "مواد فاخرة تناسب طبيعة مناخ سلطنة عُمان",
          "ضمان حقيقي ودعم متواصل بعد التركيب",
        ],
      },
    ],
  },
  fa: {
    title: "درباره ما | هنر طراحی متمایز",
    subtitle: "استودیو طراحی داخلی در مسقط، سلطنت عمان — از سال ۲۰۱۷",
    intro:
      "از سال ۲۰۱۷ در مسقط، عمان به‌عنوان یک شرکت حرفه‌ای طراحی داخلی و اجرای دکوراسیون، راهکارهای باکیفیت و خلاقانه را در سراسر عمان ارائه می‌دهیم.",
    sections: [
      {
        heading: "تجربه عمیق در بازار طراحی داخلی عمان",
        paragraphs: [
          "با شناخت عمیق از بازار طراحی داخلی عمان، خدمات طراحی اختصاصی، اجرا و تحویل کلید در دست را متناسب با نیاز هر مشتری ارائه می‌کنیم تا نتیجه‌ای ماندگار و رضایت‌بخش حاصل شود.",
          "تیم متخصص ما خلاقیت، دانش فنی و استانداردهای روز را ترکیب می‌کند تا فضاهایی لوکس، مدرن و کاربردی از ایده اولیه تا تکمیل نهایی خلق کند.",
        ],
      },
      {
        heading: "اعتماد ماندگار با تمرکز بر جزئیات",
        paragraphs: [
          "با تکیه بر کیفیت ممتاز طراحی، خدمات شخصی‌سازی‌شده و دقت در جزئیات، روابطی ماندگار و قابل‌اعتماد با مشتریان خود در سراسر عمان بنا کرده‌ایم.",
        ],
        bullets: [
          "طراحی سه‌بعدی اختصاصی و برآورد قیمت شفاف",
          "اجرای کلید در دست از اندازه‌برداری تا تحویل نهایی",
          "انتخاب متریال ممتاز سازگار با اقلیم عمان",
          "گارانتی واقعی و پشتیبانی پس از نصب",
        ],
      },
    ],
  },
};

export const SERVICES_PAGE_COPY: Record<Language, { title: string; subtitle: string; intro: string }> = {
  en: {
    title: "Interior Design & Fit-Out Services",
    subtitle: "Customized solutions for luxury homes, villas, majlis, apartments, and commercial spaces in Oman.",
    intro:
      "We specialize in premium interior design and decoration services in Oman — from dressing rooms, modern kitchens, bed and headboard decoration, TV walls, entrance wall styling, coffee bars and pantries, home libraries, room decoration, bathrooms, and ceiling design. With smart storage planning, professional material selection, and modern lighting techniques, we transform every area into a functional masterpiece.",
  },
  ar: {
    title: "خدمات التصميم والتنفيذ الداخلي",
    subtitle: "حلول مخصّصة للمنازل الفاخرة والفلل والمجالس والشقق والمساحات التجارية في عُمان.",
    intro:
      "نحن متخصصون في تقديم خدمات التصميم والديكور الداخلي الفاخر في عُمان — من غرف الملابس والمطابخ الحديثة وغرف النوم وجدران التلفاز والمداخل وأركان القهوة والبانتري والمكتبات المنزلية والحمامات والأسقف. نحوّل كل مساحة إلى تحفة عملية وفاخرة تعكس الأناقة والراحة.",
  },
  fa: {
    title: "خدمات طراحی و اجرای داخلی",
    subtitle: "راهکارهای اختصاصی برای خانه‌های لوکس، ویلاها، مجالس، آپارتمان‌ها و فضاهای تجاری در عمان.",
    intro:
      "ما در ارائه خدمات طراحی و دکوراسیون داخلی لوکس در عمان تخصص داریم — از اتاق لباس، آشپزخانه مدرن، دکوراسیون تخت و دیوار، تی‌وی وال، ورودی، کافی‌بار و پنتری، کتابخانه خانگی تا طراحی سرویس‌ها و سقف. هر فضا را به اثری کاربردی، لوکس و ماندگار تبدیل می‌کنیم.",
  },
};

export const PRIVACY_PAGES: Record<Language, PageContent> = {
  en: {
    title: "Website Privacy Policy",
    subtitle: "Protecting personal information and respecting user privacy across outstandingdesignart.com.",
    intro:
      "Outstanding Design Art operates outstandingdesignart.com and provides interior design services in Oman. This Privacy Policy explains how personal information is collected, used, stored, and protected when users interact with the website, Instagram page, advertisements, or inquiry forms associated with Outstanding Design Art.",
    sections: [
      {
        heading: "Information We Collect",
        paragraphs: [
          "Personal Information: Name, contact details, city or location, and any additional project information you choose to provide.",
          "Automatically Collected Information: When you visit our website, we may collect browser type, device information, cookies, and usage statistics.",
        ],
      },
      {
        heading: "How We Use Your Information",
        paragraphs: [
          "We use your information to contact you regarding your interior design inquiry, provide quotes or schedule consultations, improve our services, send updates if you consent, and comply with legal and safety requirements.",
          "We do not sell or share your information with third parties for marketing purposes.",
        ],
      },
      {
        heading: "Storage, Protection & Sharing",
        paragraphs: [
          "We take reasonable measures to secure your personal data including encrypted communication and restricted access. However, no online platform can guarantee 100% security.",
          "We may share your information only with service providers (e.g. WhatsApp Business API, email tools), to comply with legal requests, or to protect our rights and prevent fraud.",
        ],
      },
      {
        heading: "Your Rights & Data Retention",
        paragraphs: [
          "You have the right to request a copy of your data, ask us to correct or delete your data, or withdraw your consent at any time by contacting Hogrid365@gmail.com.",
          "We keep your information only as long as needed to provide services, comply with legal obligations, or resolve disputes, after which we securely delete it.",
        ],
      },
    ],
  },
  ar: {
    title: "سياسة الخصوصية للموقع الإلكتروني",
    subtitle: "حماية المعلومات الشخصية واحترام خصوصية المستخدمين في outstandingdesignart.com.",
    intro:
      "تدير شركة فن التصميم المتميّز (Outstanding Design Art) موقع outstandingdesignart.com وتقدّم خدمات التصميم الداخلي في عُمان. توضح سياسة الخصوصية هذه كيفية جمع واستخدام وتخزين وحماية المعلومات الشخصية عند التفاعل مع الموقع أو صفحة إنستغرام أو الإعلانات أو نماذج التواصل.",
    sections: [
      {
        heading: "المعلومات التي نجمعها",
        paragraphs: [
          "المعلومات الشخصية: الاسم، عنوان البريد الإلكتروني، المدينة أو الموقع، وأي معلومات إضافية تختار تقديمها.",
          "المعلومات التي يتم جمعها تلقائيًا: نوع المتصفح ومعلومات الجهاز والكوكيز وإحصائيات الاستخدام.",
        ],
      },
      {
        heading: "كيفية استخدام معلوماتك",
        paragraphs: [
          "نستخدم معلوماتك للتواصل معك بشأن استفسارك في التصميم الداخلي، وتقديم العروض أو تحديد مواعيد الاستشارات، وتحسين خدماتنا، وإرسال التحديثات فقط إذا وافقت، والامتثال للمتطلبات القانونية والسلامة.",
          "نحن لا نبيع أو نشارك معلوماتك مع أطراف ثالثة لأغراض التسويق.",
        ],
      },
      {
        heading: "تخزين وحماية ومشاركة المعلومات",
        paragraphs: [
          "نتخذ تدابير معقولة لتأمين بياناتك الشخصية، ومع ذلك لا يمكن لأي منصة عبر الإنترنت ضمان الأمان بنسبة 100%.",
          "قد نشارك معلوماتك فقط مع مزودي الخدمة (مثل WhatsApp Business API وأدوات البريد الإلكتروني)، أو للامتثال للطلبات القانونية، أو لحماية حقوقنا ومنع الاحتيال.",
        ],
      },
      {
        heading: "حقوقك والاحتفاظ بالبيانات",
        paragraphs: [
          "يحق لك طلب نسخة من بياناتك أو تصحيحها أو حذفها أو سحب موافقتك في أي وقت عبر التواصل معنا على: Hogrid365@gmail.com.",
          "نحتفظ بمعلوماتك فقط طالما هو ضروري لتقديم الخدمات أو الامتثال للالتزامات القانونية، ثم نقوم بحذفها بشكل آمن.",
        ],
      },
    ],
  },
  fa: {
    title: "سیاست حفظ حریم خصوصی وب‌سایت",
    subtitle: "محافظت از اطلاعات شخصی و احترام به حریم خصوصی کاربران در outstandingdesignart.com.",
    intro:
      "استودیو هنر طراحی متمایز (Outstanding Design Art) وب‌سایت outstandingdesignart.com را مدیریت کرده و خدمات طراحی داخلی در عمان را ارائه می‌دهد. این صفحه نحوه جمع‌آوری، استفاده، نگهداری و حفاظت از اطلاعات شخصی شما را توضیح می‌دهد.",
    sections: [
      {
        heading: "اطلاعاتی که جمع‌آوری می‌کنیم",
        paragraphs: [
          "اطلاعات شخصی: نام، ایمیل، شهر یا منطقه سکونت و هر اطلاعات اضافی که خودتان برای پروژه ارسال می‌کنید.",
          "اطلاعات خودکار: نوع مرورگر، اطلاعات دستگاه، کوکی‌ها و آمار عمومی بازدید.",
        ],
      },
      {
        heading: "نحوه استفاده از اطلاعات شما",
        paragraphs: [
          "از اطلاعات شما برای پاسخ به درخواست مشاوره، ارائه پیش‌فاکتور، بهبود خدمات، ارسال اطلاعیه‌ها (در صورت رضایت شما) و رعایت الزامات قانونی استفاده می‌کنیم.",
          "ما هرگز اطلاعات شما را برای اهداف تبلیغاتی نمی‌فروشیم یا با اشخاص ثالث به اشتراک نمی‌گذاریم.",
        ],
      },
      {
        heading: "نگهداری، امنیت و اشتراک‌گذاری",
        paragraphs: [
          "ما اقدامات متناسبی از جمله ارتباط رمزگذاری‌شده و دسترسی محدود را برای محافظت از داده‌های شما به‌کار می‌گیریم.",
          "اطلاعات ممکن است تنها با ارائه‌دهندگان سرویس ضروری (مانند واتساپ و ابزار ایمیل) یا به دلیل الزامات قانونی به اشتراک گذاشته شود.",
        ],
      },
      {
        heading: "حقوق شما و مدت نگهداری",
        paragraphs: [
          "شما حق دارید در هر زمان کپی اطلاعات خود را دریافت کرده، درخواست اصلاح یا حذف آن را دهید یا رضایت خود را از طریق Hogrid365@gmail.com لغو کنید.",
          "اطلاعات تنها تا زمانی که برای ارائه خدمات و تعهدات قانونی ضروری است نگهداری شده و پس از آن به‌صورت امن حذف می‌شود.",
        ],
      },
    ],
  },
};

export const REFUND_POLICY_PAGES: Record<Language, PageContent> = {
  en: {
    title: "Refund and Returns Policy",
    subtitle:
      "Clear terms for bespoke interior design, custom fabrication, and turnkey fit-out commissions in Oman.",
    intro:
      "Because Outstanding Design Art specializes in made-to-measure cabinetry, bespoke wall treatments, and turnkey interior projects tailored to each residence in Muscat, deposits and material orders follow milestone-based terms designed to protect both the client and the studio.",
    sections: [
      {
        heading: "1. Design & Consultation Deposits",
        paragraphs: [
          "Initial site visits and consultation discussions are arranged prior to formal agreement. Once a 3D design package is commissioned, the design fee covers laser measurement, spatial layouts, and photorealistic elevations.",
          "If a project is canceled before 3D drafting begins, a full refund of the design deposit is issued within 7 business days. Once design concepts have been delivered, the design fee is non-refundable.",
        ],
      },
      {
        heading: "2. Custom Joinery & Material Procurement",
        paragraphs: [
          "Upon written approval of drawings, finishes, and quotations, a production deposit is collected to reserve hardwood cores, natural stone, bronze glass, and hardware.",
          "Once materials are cut, ordered, or fabricated to your room's exact dimensions, custom items cannot be returned or refunded for change of mind.",
        ],
      },
      {
        heading: "3. Workmanship Inspection & Defect Rectification",
        paragraphs: [
          "Every completed project undergoes a guided handover inspection with the client. Any manufacturing defect, surface blemish, or hardware misalignment reported during handover or within the active workmanship warranty period will be repaired or replaced at no additional cost.",
        ],
      },
      {
        heading: "4. Changes & Rescheduling",
        paragraphs: [
          "Scope modifications requested after drawing approval may adjust the final quotation and delivery schedule. All requests must be confirmed in writing via email or WhatsApp.",
        ],
      },
      {
        heading: "5. Contact for Policy Inquiries",
        paragraphs: [
          "For questions regarding refunds, cancellations, or warranty support, please reach our Muscat studio at Hogrid365@gmail.com or via WhatsApp at +968 7922 2470.",
        ],
      },
    ],
  },
  ar: {
    title: "سياسة الاسترداد والإرجاع",
    subtitle:
      "شروط واضحة لمشاريع التصميم الداخلي والتصنيع المخصّص والتنفيذ المتكامل في سلطنة عُمان.",
    intro:
      "نظراً لأن استوديو فن التصميم المتميّز يقدّم خزائن وتكسيات جدارية وتنفيذات داخلية مصمّمة حسب المقاسات الدقيقة لكل منزل في مسقط، فإن الدفعات وطلبات الخامات تخضع لمراحل واضحة تحفظ حقوق العميل والاستوديو.",
    sections: [
      {
        heading: "1. رسوم التصميم والاستشارة",
        paragraphs: [
          "تُرتب المعاينة الأولية ومناقشة الفكرة قبل توقيع الاتفاق الرسمي. وبعد اعتماد باقة التصميم ثلاثي الأبعاد، تغطي الرسوم رفع المقاسات بالليزر والمخططات والتصورات الواقعية.",
          "في حال الإلغاء قبل بدء إعداد التصاميم ثلاثية الأبعاد، يُسترد المبلغ كاملاً خلال 7 أيام عمل. وبعد تسليم التصاميم، تصبح رسوم التصميم غير قابلة للاسترداد.",
        ],
      },
      {
        heading: "2. النجارة المخصّصة وشراء الخامات",
        paragraphs: [
          "عند اعتماد المخططات والخامات وعرض السعر كتابياً، تُدفع دفعة التصنيع لحجز الأخشاب والرخام والزجاج والإكسسوارات.",
          "بعد بدء القص أو الطلب أو التصنيع وفق المقاسات الخاصة بغرفتك، لا يمكن إرجاع القطع المخصّصة أو استرداد قيمتها بسبب تغيير الرأي.",
        ],
      },
      {
        heading: "3. فحص الجودة ومعالجة الملاحظات",
        paragraphs: [
          "يخضع كل مشروع منجز لفحص تسليم مشترك مع العميل. وأي عيب تصنيع أو ملاحظة في التشطيب أو المفصلات يتم الإبلاغ عنها عند التسليم أو خلال فترة الضمان تُعالج بالإصلاح أو الاستبدال دون تكلفة إضافية.",
        ],
      },
      {
        heading: "4. التعديلات وإعادة الجدولة",
        paragraphs: [
          "قد تؤدي التعديلات المطلوبة بعد اعتماد المخططات إلى تعديل التكلفة النهائية والجدول الزمني، ويجب تأكيد جميع الطلبات كتابياً عبر البريد الإلكتروني أو واتساب.",
        ],
      },
      {
        heading: "5. التواصل للاستفسارات",
        paragraphs: [
          "لأي استفسار حول سياسة الاسترداد أو الإلغاء أو الضمان، يرجى التواصل معنا عبر البريد الإلكتروني Hogrid365@gmail.com أو عبر واتساب على الرقم +968 7922 2470.",
        ],
      },
    ],
  },
  fa: {
    title: "سیاست بازگشت وجه و لغو سفارش",
    subtitle:
      "قوانین شفاف برای پروژه‌های طراحی داخلی، ساخت سفارشی و اجرای کلید در دست در عمان.",
    intro:
      "از آنجا که استودیو هنر طراحی متمایز (Outstanding Design Art) خدمات نجاری سفارشی، دیوارکوب و اجرای داخلی دقیق بر اساس ابعاد هر منزل در مسقط را ارائه می‌دهد، پیش‌پرداخت‌ها و سفارش متریال تابع مراحل قراردادی شفاف برای حفظ حقوق کارفرما و استودیو است.",
    sections: [
      {
        heading: "۱. پیش‌پرداخت طراحی و مشاوره",
        paragraphs: [
          "بازدید اولیه و گفتگوی مشاوره‌ای پیش از قرارداد رسمی هماهنگ می‌شود. پس از سفارش بسته طراحی سه‌بعدی، هزینه طراحی شامل برداشت لیزری ابعاد، پلان‌ها و رندرهای واقعی است.",
          "در صورت لغو پیش از آغاز طراحی سه‌بعدی، وجه پرداختی ظرف ۷ روز کاری به‌طور کامل بازگردانده می‌شود. پس از تحویل طرح‌های سه‌بعدی، هزینه طراحی غیرقابل بازگشت است.",
        ],
      },
      {
        heading: "۲. ساخت سفارشی و تأمین متریال",
        paragraphs: [
          "پس از تأیید کتبی نقشه‌ها، متریال و پیش‌فاکتور، پیش‌پرداخت تولید برای رزرو چوب، سنگ طبیعی، شیشه و یراق‌آلات دریافت می‌شود.",
          "پس از آغاز برش، سفارش یا تولید بر اساس ابعاد اختصاصی فضای شما، اقلام سفارشی‌ساز به دلیل تغییر سلیقه قابل بازگشت یا استرداد نیستند.",
        ],
      },
      {
        heading: "۳. بازرسی کیفیت و رفع ایرادات",
        paragraphs: [
          "تمامی پروژه‌های تکمیل‌شده همراه با کارفرما تحویل و بررسی می‌شوند. هرگونه نقص ساخت، ایراد سطحی یا ناهماهنگی یراق‌آلات که هنگام تحویل یا در طول دوره گارانتی گزارش شود، بدون هزینه اضافی اصلاح یا تعویض می‌گردد.",
        ],
      },
      {
        heading: "۴. تغییرات محدوده و زمان‌بندی",
        paragraphs: [
          "هرگونه تغییر در طرح پس از تأیید نقشه‌ها ممکن است بر هزینه نهایی و زمان تحویل اثر بگذارد و باید به‌صورت کتبی از طریق ایمیل یا واتساپ تأیید شود.",
        ],
      },
      {
        heading: "۵. تماس برای پرسش‌ها",
        paragraphs: [
          "برای هرگونه پرسش درباره لغو سفارش، بازگشت وجه یا گارانتی، با ایمیل Hogrid365@gmail.com یا واتساپ +968 7922 2470 در ارتباط باشید.",
        ],
      },
    ],
  },
};

export interface BlogTopicPreview {
  title: string;
  description: string;
  tag: string;
}

export const BLOG_PAGE_COPY: Record<
  Language,
  {
    kicker: string;
    heading: string;
    intro: string;
    emptyHeading: string;
    emptyDescription: string;
    plannedHeading: string;
    topics: BlogTopicPreview[];
    ctaPrimary: string;
    ctaSecondary: string;
  }
> = {
  en: {
    kicker: "Studio Journal",
    heading: "Design Notes & Guides",
    intro:
      "Practical insights on luxury interior architecture, bespoke joinery, materials, and climate-smart finishes crafted for homes in Muscat and across Oman.",
    emptyHeading: "First Articles Coming Soon",
    emptyDescription:
      "Our blog section is prepared and ready for upcoming SEO guides and project stories. No articles have been published yet—in the meantime, explore our completed Muscat portfolio or message our team with your design questions.",
    plannedHeading: "Upcoming Editorial Topics",
    topics: [
      {
        tag: "Closets & Dressing Rooms",
        title: "Planning a Walk-In Dressing Room for Omani Villas",
        description:
          "How to balance ventilation, bronze glass cabinetry, island proportions, and warm LED lighting.",
      },
      {
        tag: "Kitchens & Materials",
        title: "Choosing Moisture-Resistant Kitchen Cores for Muscat's Climate",
        description:
          "Comparing marine-grade plywood, lacquered surfaces, and natural stone countertops for long-term durability.",
      },
      {
        tag: "Lighting & Walls",
        title: "Layered Lighting Ideas for TV Walls, Entrances & Majlis",
        description:
          "Combining concealed linear coves with fluted wood and travertine slabs for calm architectural warmth.",
      },
    ],
    ctaPrimary: "Explore Completed Projects",
    ctaSecondary: "Request Consultation",
  },
  ar: {
    kicker: "مقالات الاستوديو",
    heading: "المقالات وأدلة التصميم",
    intro:
      "نصائح عملية حول العمارة الداخلية الفاخرة، والنجارة المخصّصة، والخامات المقاومة لمناخ مسقط وسلطنة عُمان.",
    emptyHeading: "المقالات الأولى قريباً",
    emptyDescription:
      "تم تجهيز قسم المقالات ليكون جاهزاً لنشر أدلة التصميم وقصص المشاريع المستقبلية. لم تُنشر أي مقالات بعد، ويمكنك حالياً استعراض مشاريعنا المنجزة في مسقط أو التواصل معنا مباشرة.",
    plannedHeading: "مواضيع قادمة",
    topics: [
      {
        tag: "الخزائن وغرف الملابس",
        title: "كيف تخطط لغرفة ملابس متكاملة في فلل عُمان",
        description:
          "تحقيق التوازن بين التهوية والزجاج البرونزي وأبعاد الجزيرة الوسطية وإضاءة LED الدافئة.",
      },
      {
        tag: "المطابخ والخامات",
        title: "اختيار خامات مطبخ مقاومة للرطوبة لمناخ مسقط",
        description:
          "مقارنة عملية بين الأخشاب المقاومة للرطوبة والدهانات الراقية وأسطح الرخام الطبيعي.",
      },
      {
        tag: "الإضاءة والجدران",
        title: "أفكار إضاءة مخفية لجدران التلفاز والمداخل والمجالس",
        description:
          "دمج القنوات الضوئية الخطية مع الخشب المخدد والترافرتين لإضفاء دفء معماري هادئ.",
      },
    ],
    ctaPrimary: "استكشف المشاريع المنجزة",
    ctaSecondary: "اطلب استشارة",
  },
  fa: {
    kicker: "مجله استودیو",
    heading: "وبلاگ و راهنماهای طراحی",
    intro:
      "نکات تخصصی درباره طراحی داخلی لوکس، نجاری سفارشی، انتخاب متریال و اجرای متناسب با اقلیم مسقط و عمان.",
    emptyHeading: "نخستین مقالات به‌زودی منتشر می‌شوند",
    emptyDescription:
      "بخش وبلاگ برای انتشار مقالات تخصصی و سئوی گوگل آماده شده است. هنوز مقاله‌ای منتشر نشده است؛ در این فاصله می‌توانید گالری پروژه‌های اجراشده در مسقط را ببینید یا با تیم ما مشورت کنید.",
    plannedHeading: "موضوعات پیش‌رو",
    topics: [
      {
        tag: "کلوزت و اتاق لباس",
        title: "اصول طراحی واک‌این کلوزت برای ویلاهای عمان",
        description:
          "ایجاد تعادل میان تهویه، کابینت شیشه‌ای برنزی، ابعاد جزیره و نورپردازی خطی گرم.",
      },
      {
        tag: "آشپزخانه و متریال",
        title: "انتخاب کابینت مقاوم در برابر رطوبت برای اقلیم مسقط",
        description:
          "مقایسه مغزی‌های ضد رطوبت، روکش‌های مات و صفحات سنگی طبیعی برای ماندگاری طولانی.",
      },
      {
        tag: "نورپردازی و دیوارها",
        title: "ایده‌های نور مخفی برای تی‌وی وال، ورودی و مجلس",
        description:
          "ترکیب لاینرهای نوری با چوب شیاردار و تراورتن برای خلق آرامش و شکوه معماری.",
      },
    ],
    ctaPrimary: "مشاهده پروژه‌های اجراشده",
    ctaSecondary: "درخواست مشاوره",
  },
};

