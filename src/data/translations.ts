import { STUDIO_MEDIA } from "../assets";
import type { CategoryMeta, Language } from "../types";

export const CATEGORY_LIST: CategoryMeta[] = [
  {
    key: "closet",
    en: "Closet",
    ar: "الخزانة (الكُلوزِت)",
    fa: "کلوزت و کمد دیواری",
    count: 9,
    enDescription: "Floor-to-ceiling wardrobes with bronze glass, soft-close joinery, and warm LED shelving.",
    arDescription: "خزائن ممتدة من الأرض حتى السقف بزجاج برونزي، ومفصلات إغلاق ناعم، وإضاءة داخلية دافئة.",
    faDescription: "کمدهای کف تا سقف با شیشه برنزی، یراق‌آلات آرام‌بند و نورپردازی خطی گرم در طبقات.",
    previewImage: STUDIO_MEDIA.closetLuxury,
  },
  {
    key: "tv-stand",
    en: "TV Stand",
    ar: "وحدة التلفاز",
    fa: "تی‌وی وال و میز تلویزیون",
    count: 2,
    enDescription: "Architectural media walls balancing backlit travertine, fluted walnut, and concealed wiring.",
    arDescription: "جدران تلفاز معمارية تجمع بين حجر الترافرتين المضاء، وخشب الجوز المخدد، والتمديدات المخفية.",
    faDescription: "دیوارهای معماری تلویزیون با سنگ تراورتن نورپردازی‌شده، چوب گردوی شیاردار و سیم‌کشی کاملاً مخفی.",
    previewImage: STUDIO_MEDIA.tvWall,
  },
  {
    key: "entrance-wall",
    en: "Entrance Wall Decoration",
    ar: "ديكور جدار المدخل",
    fa: "دکوراسیون دیوار ورودی",
    count: 2,
    enDescription: "Sculptural arrival foyers featuring marble paneling, brushed brass inlays, and bespoke consoles.",
    arDescription: "مداخل استقبال منحوتة بألواح الرخام، وتطعيمات النحاس المصقول، وطاولات الكونسول المصممة خصيصاً.",
    faDescription: "ورودی‌های مجسمه‌وار با پنل‌های سنگ مرمر، فریم‌های برنجی مات و کنسول‌های سفارشی‌ساز.",
    previewImage: STUDIO_MEDIA.entranceLuxury,
  },
  {
    key: "kitchen-cabinets",
    en: "Kitchen Cabinets",
    ar: "خزائن المطبخ",
    fa: "کابینت آشپزخانه",
    count: 1,
    enDescription: "Precision cabinetry engineered with moisture-resistant cores and bookmatched stone islands.",
    arDescription: "خزائن مطابخ دقيقة التصنيع بخامات مقاومة للرطوبة وجزر رخامية متطابقة العروق.",
    faDescription: "کابینت‌های دقیق با مغزی مقاوم در برابر رطوبت و جزیره‌های مرمرین بوک‌مچ‌شده.",
    previewImage: STUDIO_MEDIA.kitchenLuxury,
  },
  {
    key: "dressing-room",
    en: "Dressing Room",
    ar: "غرفة الملابس",
    fa: "اتاق لباس (واک‌این کلوزت)",
    count: 1,
    enDescription: "Boutique-inspired walk-in suites with watch islands, leather valet seating, and mood lighting.",
    arDescription: "أجنحة ملابس فاخرة مستوحاة من البوتيكات العالمية مع جزر إكسسوارات ومقاعد جلدية وإضاءة محيطية.",
    faDescription: "سوئیت‌های لباس با الهام از بوتیک‌های لوکس، همراه با جزیره اکسسوری، نیمکت چرمی و نورپردازی ملایم.",
    previewImage: STUDIO_MEDIA.dressingSuite,
  },
  {
    key: "coffee-bar",
    en: "Coffee Bar",
    ar: "ركن القهوة",
    fa: "کافی‌بار خانگی",
    count: 1,
    enDescription: "Tailored espresso stations and hospitality pantries framed in dark walnut and honed stone.",
    arDescription: "محطات قهوة وضيافة مصممة حسب الطلب بإطارات من خشب الجوز الداكن والرخام المطفي.",
    faDescription: "ایستگاه‌های اسپرسو و پذیرایی اختصاصی در قاب چوب گردوی تیره و سنگ مات.",
    previewImage: STUDIO_MEDIA.coffeeBarLuxury,
  },
  {
    key: "boys-room",
    en: "Boys Room Decoration",
    ar: "ديكور غرف الأولاد",
    fa: "دکوراسیون اتاق پسرانه",
    count: 1,
    enDescription: "Calm, adaptable youth bedrooms with integrated study desks, wall paneling, and hidden storage.",
    arDescription: "غرف شباب هادئة وعملية بمكاتب دراسة مدمجة وتكسية جدارية وتخزين ذكي مخفي.",
    faDescription: "اتاق‌های آرام و کاربردی نوجوانان با میز تحریر یکپارچه، دیوارکوب مدرن و فضای ذخیره‌سازی مخفی.",
    previewImage: STUDIO_MEDIA.boysRoom,
  },
  {
    key: "girls-room",
    en: "Girls Room Decoration",
    ar: "ديكور غرف البنات",
    fa: "دکوراسیون اتاق دخترانه",
    count: 1,
    enDescription: "Refined serene suites combining soft fluted joinery, arched vanity mirrors, and warm lighting.",
    arDescription: "غرف أنيقة وهادئة تجمع بين النجارة المخددة الناعمة ومرايا الزينة المقوسة والإضاءة الدافئة.",
    faDescription: "اتاق‌های لطیف و شیک با نجاری شیاردار، آینه میز آرایش قوسی و نورپردازی گرم.",
    previewImage: STUDIO_MEDIA.girlsRoom,
  },
];

export const COMPANY_STATS = [
  {
    key: "projects",
    target: 200,
    prefix: "+",
    suffix: "",
    enLabel: "Completed Projects",
    arLabel: "المشاريع المنجزة",
    faLabel: "پروژه تکمیل‌شده",
  },
  {
    key: "satisfaction",
    target: 100,
    prefix: "",
    suffix: "%",
    enLabel: "Satisfaction Rate",
    arLabel: "نسبة الرضا",
    faLabel: "رضایت مشتریان",
  },
  {
    key: "craftsmen",
    target: 25,
    prefix: "",
    suffix: "",
    enLabel: "Expert Craftsmen",
    arLabel: "حرفياً خبيراً",
    faLabel: "استادکار متخصص",
  },
  {
    key: "hours",
    target: 2000,
    prefix: "+",
    suffix: "",
    enLabel: "Hours Of Craftsmanship",
    arLabel: "ساعة عمل",
    faLabel: "ساعت کار حرفه‌ای",
  },
] as const;

export const UI_COPY: Record<
  Language,
  {
    brand: string;
    tagline: string;
    locationLabel: string;
    establishedLabel: string;
    nav: {
      home: string;
      projects: string;
      services: string;
      studio: string;
      blog: string;
      about: string;
      contact: string;
      supportLabel: string;
      switchLang: string;
      openMenu: string;
      closeMenu: string;
    };
    hero: {
      kicker: string;
      headline: string;
      subheadline: string;
      primaryCta: string;
      secondaryCta: string;
      scrollLabel: string;
    };
    stats: {
      kicker: string;
      heading: string;
      description: string;
    };
    servicesHome: {
      kicker: string;
      heading: string;
      description: string;
      projectSingular: string;
      projectPlural: string;
      viewAll: string;
    };
    recentHome: {
      kicker: string;
      heading: string;
      description: string;
      viewAll: string;
    };
    process: {
      kicker: string;
      heading: string;
      description: string;
      steps: {
        number: string;
        phase: string;
        title: string;
        description: string;
      }[];
    };
    ctaBanner: {
      kicker: string;
      heading: string;
      description: string;
      whatsappCta: string;
      contactCta: string;
    };
    portfolio: {
      kicker: string;
      heading: string;
      description: string;
      allFilter: string;
      searchPlaceholder: string;
      showingPrefix: string;
      showingSuffix: string;
      emptyHeading: string;
      emptyDescription: string;
      resetFilters: string;
      photosUnit: string;
      viewProject: string;
    };
    detail: {
      breadcrumbHome: string;
      breadcrumbProjects: string;
      specsHeading: string;
      categoryLabel: string;
      locationLabel: string;
      dateLabel: string;
      galleryCountLabel: string;
      scopeHeading: string;
      materialsHeading: string;
      whatsappSimilar: string;
      whatsappSimilarMessage: (title: string, location: string) => string;
      galleryHeading: string;
      openLightboxHint: string;
      relatedHeading: string;
      backToProjects: string;
      notFoundHeading: string;
      notFoundDesc: string;
    };
    lightbox: {
      close: string;
      previous: string;
      next: string;
      zoomIn: string;
      zoomOut: string;
    };
    contact: {
      kicker: string;
      heading: string;
      description: string;
      phoneTitle: string;
      emailTitle: string;
      locationTitle: string;
      locationValue: string;
      instagramTitle: string;
      hoursLabel: string;
      hoursValue: string;
      formHeading: string;
      formDescription: string;
      nameLabel: string;
      namePlaceholder: string;
      areaLabel: string;
      areaPlaceholder: string;
      serviceLabel: string;
      detailsLabel: string;
      detailsPlaceholder: string;
      submitBtn: string;
      readyTitle: string;
      readyDescription: string;
      openWhatsAppBtn: string;
      editInquiryBtn: string;
      validationError: string;
    };
    about: {
      kicker: string;
      ctaHeading: string;
      ctaDesc: string;
      ctaBtn: string;
    };
    servicesPage: {
      kicker: string;
      exploreLink: string;
      inquireLink: string;
    };
    privacy: {
      kicker: string;
      lastUpdated: string;
    };
    footer: {
      description: string;
      quickLinksHeading: string;
      servicesHeading: string;
      contactHeading: string;
      privacyLink: string;
      copyright: string;
    };
  }
> = {
  en: {
    brand: "Outstanding Design Art",
    tagline: "Modern Space Styling — Bringing elegance, comfort, and function together",
    locationLabel: "Muscat, Sultanate of Oman",
    establishedLabel: "Established 2017",
    nav: {
      home: "Home",
      projects: "Projects",
      services: "Services",
      studio: "Material Studio",
      blog: "Blog",
      about: "About us",
      contact: "Contact us",
      supportLabel: "Support",
      switchLang: "العربية",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      kicker: "",
      headline: "Modern Space Styling",
      subheadline: "Bringing elegance, comfort, and function together",
      primaryCta: "Explore Our Services",
      secondaryCta: "Contact us",
      scrollLabel: "Scroll to discover",
    },
    stats: {
      kicker: "Best Facts of Our Company",
      heading: "Measurable Craftsmanship Across Muscat",
      description:
        "Since 2017, our in-house designers, joiners, and site engineers have delivered residences where every millimeter aligns with daily living.",
    },
    servicesHome: {
      kicker: "Core Specialties",
      heading: "Eight Architectural Disciplines, One Studio",
      description:
        "Select a category to inspect completed joinery, stone, and lighting work across Muscat neighborhoods.",
      projectSingular: "project",
      projectPlural: "projects",
      viewAll: "Explore All Services",
    },
    recentHome: {
      kicker: "Selected Portfolio",
      heading: "Recent Projects in Muscat",
      description:
        "A curated look at our latest bespoke closets, media walls, foyers, kitchens, and hospitality niches.",
      viewAll: "View All 18 Projects",
    },
    process: {
      kicker: "Turnkey Execution",
      heading: "From Concept Sketch to Handover",
      description:
        "A disciplined four-phase studio process ensures material honesty, schedule clarity, and effortless installation.",
      steps: [
        {
          number: "01",
          phase: "Phase 01",
          title: "Custom 3D Design",
          description:
            "On-site laser measurement in Muscat followed by photorealistic 3D elevations, lighting plans, and circulation studies.",
        },
        {
          number: "02",
          phase: "Phase 02",
          title: "Premium Materials",
          description:
            "Direct curation of moisture-resistant hardwood cores, natural travertine, smoked glass, and brushed champagne brass.",
        },
        {
          number: "03",
          phase: "Phase 03",
          title: "Precision Fit-Out",
          description:
            "In-house fabrication by 25 expert craftsmen using concealed joinery tolerances and calibrated warm LED integration.",
        },
        {
          number: "04",
          phase: "Phase 04",
          title: "Turnkey Delivery",
          description:
            "Final detailing, soft-close calibration, cleaning, and guided handover across Al Khoud, Bawshar, Qurum, and beyond.",
        },
      ],
    },
    ctaBanner: {
      kicker: "",
      heading: "Planning a Project in Oman?",
      description:
        "Send us your room measurements or floor plan to discuss your project.",
      whatsappCta: "Chat on WhatsApp",
      contactCta: "Schedule Consultation",
    },
    portfolio: {
      kicker: "Complete Archive",
      heading: "Interior Design Portfolio",
      description:
        "Browse all 18 completed residential projects across Muscat by specialty category or neighborhood.",
      allFilter: "All",
      searchPlaceholder: "Search project or Muscat area (e.g. Bawshar, Qurum)...",
      showingPrefix: "Showing",
      showingSuffix: "projects",
      emptyHeading: "No Matching Projects",
      emptyDescription: "Try clearing your search term or selecting a different category.",
      resetFilters: "Reset Filters",
      photosUnit: "photos",
      viewProject: "View Project",
    },
    detail: {
      breadcrumbHome: "Home",
      breadcrumbProjects: "Projects",
      specsHeading: "Project Specifications",
      categoryLabel: "Category",
      locationLabel: "Location",
      dateLabel: "Completed",
      galleryCountLabel: "Gallery",
      scopeHeading: "Scope of Work",
      materialsHeading: "Primary Materials",
      whatsappSimilar: "Request Similar Design on WhatsApp",
      whatsappSimilarMessage: (title, location) =>
        `Hello Outstanding Design Art, I would like to inquire about a design similar to "${title}" (${location}).`,
      galleryHeading: "Project Gallery",
      openLightboxHint: "Click any photograph to view full screen",
      relatedHeading: "Related Projects",
      backToProjects: "Back to Portfolio",
      notFoundHeading: "Project Not Found",
      notFoundDesc: "The project you requested could not be located in our archive.",
    },
    lightbox: {
      close: "Close gallery",
      previous: "Previous image",
      next: "Next image",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
    },
    contact: {
      kicker: "Muscat Studio",
      heading: "Start a Conversation",
      description:
        "Reach our team directly via phone, WhatsApp, or email, or prepare a project brief below to open an instant inquiry.",
      phoneTitle: "Phone & WhatsApp",
      emailTitle: "Email",
      locationTitle: "Studio Location",
      locationValue: "Muscat, Sultanate of Oman",
      instagramTitle: "Instagram",
      hoursLabel: "Hours",
      hoursValue: "Saturday – Thursday, 9:00 AM – 8:00 PM",
      formHeading: "Project Inquiry Brief",
      formDescription:
        "Complete the fields below to generate a structured WhatsApp message directly for our senior design consultants.",
      nameLabel: "Full Name",
      namePlaceholder: "e.g. Tariq Al Harthy",
      areaLabel: "Area in Muscat",
      areaPlaceholder: "e.g. Muscat Hills, Bawshar, Qurum",
      serviceLabel: "Service Type",
      detailsLabel: "Project Details",
      detailsPlaceholder: "Approximate room dimensions, preferred style, timeline, or special requirements...",
      submitBtn: "Prepare WhatsApp Inquiry",
      readyTitle: "Your Inquiry Is Ready",
      readyDescription: "Click below to send this formatted brief directly to our team on WhatsApp.",
      openWhatsAppBtn: "Send via WhatsApp",
      editInquiryBtn: "Edit Brief",
      validationError: "Please enter your name and area in Muscat before continuing.",
    },
    about: {
      kicker: "About the Studio",
      ctaHeading: "Experience Turnkey Excellence in Muscat",
      ctaDesc: "Visit our portfolio archive or discuss your upcoming villa renovation with our architects.",
      ctaBtn: "Explore Portfolio",
    },
    servicesPage: {
      kicker: "Studio Capabilities",
      exploreLink: "View Projects",
      inquireLink: "Request Consultation",
    },
    privacy: {
      kicker: "Legal Information",
      lastUpdated: "Last updated: January 2026",
    },
    footer: {
      description:
        "Premier interior design, bespoke cabinetry, and turnkey fit-out studio crafting timeless living spaces in Muscat, Oman since 2017.",
      quickLinksHeading: "Navigation",
      servicesHeading: "Specialties",
      contactHeading: "Direct Contact",
      privacyLink: "Privacy Policy",
      copyright: "All rights reserved.",
    },
  },
  ar: {
    brand: "فن التصميم المتميّز",
    tagline: "تنسيق المساحات الحديثة — نجمع بين الأناقة والراحة والوظيفة في انسجام واحد",
    locationLabel: "مسقط، سلطنة عُمان",
    establishedLabel: "تأسست عام 2017",
    nav: {
      home: "الرئيسية",
      projects: "المشاريع",
      services: "الخدمات",
      studio: "استوديو الخامات",
      blog: "المدونة",
      about: "من نحن",
      contact: "اتصل بنا",
      supportLabel: "الدعم",
      switchLang: "English",
      openMenu: "فتح القائمة",
      closeMenu: "إغلاق القائمة",
    },
    hero: {
      kicker: "",
      headline: "تنسيق المساحات الحديثة",
      subheadline: "نجمع بين الأناقة والراحة والوظيفة في انسجام واحد",
      primaryCta: "استكشف خدماتنا",
      secondaryCta: "اتصل بنا",
      scrollLabel: "مرر لاكتشاف المزيد",
    },
    stats: {
      kicker: "أفضل الحقائق عن شركتنا",
      heading: "حرفية موثقة في مختلف أحياء مسقط",
      description:
        "منذ عام 2017، يعمل فريقنا من المصممين والحرفيين والمهندسين على تسليم مساحات سكنية يُراعى فيها كل تفصيل لخدمة الحياة اليومية.",
    },
    servicesHome: {
      kicker: "التخصصات الأساسية",
      heading: "ثمانية تخصصات معمارية في استوديو واحد",
      description:
        "اختر الفئة لاستعراض أعمال النجارة والرخام والإضاءة المنفذة في مختلف أحياء مسقط.",
      projectSingular: "مشروع",
      projectPlural: "مشاريع",
      viewAll: "استعرض جميع الخدمات",
    },
    recentHome: {
      kicker: "أعمال مختارة",
      heading: "أحدث مشاريعنا في مسقط",
      description:
        "مختارات من أحدث الخزائن المصممة حسب الطلب، ووحدات التلفاز، والمداخل، والمطابخ، وأركان الضيافة.",
      viewAll: "عرض جميع المشاريع الـ 18",
    },
    process: {
      kicker: "التنفيذ المتكامل",
      heading: "من المخطط الأولي إلى تسليم المفتاح",
      description:
        "منهجية عمل دقيقة من أربع مراحل تضمن جودة الخامات، ووضوح الجدول الزمني، وسلاسة التركيب.",
      steps: [
        {
          number: "01",
          phase: "المرحلة 01",
          title: "تصميم ثلاثي الأبعاد",
          description:
            "رفع مقاسات دقيق بالليزر داخل مسقط يليه مخططات ثلاثية الأبعاد واقعية وتوزيع مدروس للإضاءة والحركة.",
        },
        {
          number: "02",
          phase: "المرحلة 02",
          title: "خامات فاخرة مختارة",
          description:
            "انتقاء مباشر للأخشاب المقاومة للرطوبة، وحجر الترافرتين الطبيعي، والزجاج المدخن، والنحاس المصقول.",
        },
        {
          number: "03",
          phase: "المرحلة 03",
          title: "تنفيذ وتصنيع دقيق",
          description:
            "تصنيع داخلي على يد 25 حرفياً خبيراً بتفاصيل تجميع مخفية وإضاءة LED دافئة مدمجة بدقة.",
        },
        {
          number: "04",
          phase: "المرحلة 04",
          title: "تسليم متكامل للمفتاح",
          description:
            "تشطيب نهائي، وضبط المفصلات الناعمة، وتنظيف وتسليم منظم في الخوض وبوشر والقرم ومختلف مناطق مسقط.",
        },
      ],
    },
    ctaBanner: {
      kicker: "",
      heading: "هل تخطط لمشروع في عُمان؟",
      description:
        "أرسل لنا مقاسات الغرفة أو المخطط لمناقشة مشروعك.",
      whatsappCta: "تواصل عبر واتساب",
      contactCta: "احجز استشارة",
    },
    portfolio: {
      kicker: "الأرشيف الكامل",
      heading: "معرض المشاريع",
      description:
        "تصفح جميع المشاريع السكنية الـ 18 المنجزة في مسقط حسب الفئة أو الحي.",
      allFilter: "الكل",
      searchPlaceholder: "ابحث باسم المشروع أو الحي (مثل بوشر، القرم)...",
      showingPrefix: "عرض",
      showingSuffix: "مشاريع",
      emptyHeading: "لا توجد مشاريع مطابقة",
      emptyDescription: "جرّب مسح عبارة البحث أو اختيار فئة أخرى.",
      resetFilters: "إعادة ضبط التصفية",
      photosUnit: "صور",
      viewProject: "عرض المشروع",
    },
    detail: {
      breadcrumbHome: "الرئيسية",
      breadcrumbProjects: "المشاريع",
      specsHeading: "مواصفات المشروع",
      categoryLabel: "الفئة",
      locationLabel: "الموقع",
      dateLabel: "تاريخ الإنجاز",
      galleryCountLabel: "المعرض",
      scopeHeading: "نطاق العمل",
      materialsHeading: "الخامات الرئيسية",
      whatsappSimilar: "اطلب تصميماً مشابهاً عبر واتساب",
      whatsappSimilarMessage: (title, location) =>
        `مرحباً فن التصميم المتميّز، أرغب في الاستفسار عن تصميم مشابه لمشروع "${title}" (${location}).`,
      galleryHeading: "صور المشروع",
      openLightboxHint: "انقر على أي صورة للعرض بملء الشاشة",
      relatedHeading: "مشاريع ذات صلة",
      backToProjects: "العودة إلى المعرض",
      notFoundHeading: "لم يتم العثور على المشروع",
      notFoundDesc: "تعذر العثور على المشروع المطلوب في أرشيفنا.",
    },
    lightbox: {
      close: "إغلاق المعرض",
      previous: "الصورة السابقة",
      next: "الصورة التالية",
      zoomIn: "تكبير",
      zoomOut: "تصغير",
    },
    contact: {
      kicker: "استوديو مسقط",
      heading: "ابدأ المحادثة",
      description:
        "تواصل مع فريقنا مباشرة عبر الهاتف أو واتساب أو البريد الإلكتروني، أو جهّز ملخص مشروعك أدناه لإرسال استفسار فوري.",
      phoneTitle: "الهاتف وواتساب",
      emailTitle: "البريد الإلكتروني",
      locationTitle: "موقع الاستوديو",
      locationValue: "مسقط، سلطنة عُمان",
      instagramTitle: "إنستغرام",
      hoursLabel: "ساعات العمل",
      hoursValue: "السبت – الخميس، 9:00 صباحاً – 8:00 مساءً",
      formHeading: "نموذج استشارة المشروع",
      formDescription:
        "أكمل الحقول التالية لإنشاء رسالة واتساب منسقة تُرسل مباشرة إلى مستشاري التصميم لدينا.",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "مثال: طارق الحارثي",
      areaLabel: "المنطقة في مسقط",
      areaPlaceholder: "مثال: تلال مسقط، بوشر، القرم",
      serviceLabel: "نوع الخدمة",
      detailsLabel: "تفاصيل المشروع",
      detailsPlaceholder: "الأبعاد التقريبية للمساحة، النمط المفضل، الموعد المستهدف، أو أي متطلبات خاصة...",
      submitBtn: "تجهيز رسالة واتساب",
      readyTitle: "استفسارك جاهز للإرسال",
      readyDescription: "انقر أدناه لإرسال هذا الملخص المنسق مباشرة إلى فريقنا عبر واتساب.",
      openWhatsAppBtn: "إرسال عبر واتساب",
      editInquiryBtn: "تعديل الطلب",
      validationError: "يرجى إدخال الاسم والمنطقة في مسقط قبل المتابعة.",
    },
    about: {
      kicker: "عن الاستوديو",
      ctaHeading: "اختبر التميز في التنفيذ المتكامل بمسقط",
      ctaDesc: "تصفح أرشيف أعمالنا أو ناقش مشروعك السكني القادم مع مهندسينا.",
      ctaBtn: "استكشف المعرض",
    },
    servicesPage: {
      kicker: "قدرات الاستوديو",
      exploreLink: "عرض المشاريع",
      inquireLink: "اطلب استشارة",
    },
    privacy: {
      kicker: "المعلومات القانونية",
      lastUpdated: "آخر تحديث: يناير 2026",
    },
    footer: {
      description:
        "استوديو رائد في التصميم الداخلي والخزائن المصممة حسب الطلب والتنفيذ المتكامل في مسقط، سلطنة عُمان منذ عام 2017.",
      quickLinksHeading: "روابط سريعة",
      servicesHeading: "التخصصات",
      contactHeading: "التواصل المباشر",
      privacyLink: "سياسة الخصوصية",
      copyright: "جميع الحقوق محفوظة.",
    },
  },
  fa: {
    brand: "هنر طراحی متمایز",
    tagline: "چیدمان فضاهای مدرن — تلفیق شکوه، آرامش و کارایی در یک هارمونی بی‌نقص",
    locationLabel: "مسقط، سلطنت عمان",
    establishedLabel: "تأسیس از سال ۲۰۱۷",
    nav: {
      home: "صفحه اصلی",
      projects: "پروژه‌ها",
      services: "خدمات",
      studio: "استودیو متریال",
      blog: "وبلاگ",
      about: "درباره ما",
      contact: "تماس با ما",
      supportLabel: "پشتیبانی",
      switchLang: "English",
      openMenu: "باز کردن منو",
      closeMenu: "بستن منو",
    },
    hero: {
      kicker: "",
      headline: "چیدمان فضاهای مدرن",
      subheadline: "تلفیق شکوه، آرامش و کارایی در یک هارمونی بی‌نقص",
      primaryCta: "مشاهده خدمات ما",
      secondaryCta: "تماس با ما",
      scrollLabel: "برای کشف بیشتر اسکرول کنید",
    },
    stats: {
      kicker: "آمار و دستاوردهای استودیو",
      heading: "مهارت و کیفیت اثبات‌شده در سراسر مسقط",
      description:
        "از سال ۲۰۱۷، تیم طراحان، نجاران و مهندسان اجرایی ما فضاهایی را خلق کرده‌اند که هر میلی‌متر آن با زندگی روزمره هماهنگ است.",
    },
    servicesHome: {
      kicker: "تخصص‌های اصلی",
      heading: "هشت شاخه معماری داخلی در یک استودیو",
      description:
        "هر دسته‌بندی را انتخاب کنید تا نمونه‌کارهای نجاری، سنگ و نورپردازی اجراشده در محله‌های مسقط را ببینید.",
      projectSingular: "پروژه",
      projectPlural: "پروژه",
      viewAll: "مشاهده همه خدمات",
    },
    recentHome: {
      kicker: "آثار برگزیده",
      heading: "جدیدترین پروژه‌های اجراشده در مسقط",
      description:
        "گزیده‌ای از تازه‌ترین کلوزت‌های سفارشی، تی‌وی وال‌ها، ورودی‌های لوکس، آشپزخانه‌ها و کافی‌بارهای خانگی.",
      viewAll: "مشاهده همه ۱۸ پروژه",
    },
    process: {
      kicker: "اجرای کلید در دست",
      heading: "از طرح اولیه سه‌بعدی تا تحویل نهایی",
      description:
        "روند چهارمرحله‌ای منظم که اصالت متریال، شفافیت زمان‌بندی و نصب بی‌دغدغه را تضمین می‌کند.",
      steps: [
        {
          number: "۰۱",
          phase: "مرحله ۰۱",
          title: "طراحی سه‌بعدی اختصاصی",
          description:
            "برداشت دقیق ابعاد با لیزر در مسقط و ارائه رندرهای واقعی سه‌بعدی، نقشه نورپردازی و بررسی چیدمان فضا.",
        },
        {
          number: "۰۲",
          phase: "مرحله ۰۲",
          title: "انتخاب متریال ممتاز",
          description:
            "گزینش مستقیم چوب‌های مقاوم در برابر رطوبت، تراورتن طبیعی، شیشه دودی و برنج شامپاینی برس‌خورده.",
        },
        {
          number: "۰۳",
          phase: "مرحله ۰۳",
          title: "ساخت و اجرای دقیق",
          description:
            "تولید اختصاصی توسط ۲۵ استادکار مجرب با اتصالات مخفی و یکپارچه‌سازی نور خطی LED گرم.",
        },
        {
          number: "۰۴",
          phase: "مرحله ۰۴",
          title: "تحویل کامل کلید در دست",
          description:
            "نازک‌کاری نهایی، تنظیم یراق‌آلات آرام‌بند، نظافت و تحویل منظم در الخوض، بوشر، القرم و سراسر مسقط.",
        },
      ],
    },
    ctaBanner: {
      kicker: "",
      heading: "برای پروژه‌ای در عمان برنامه‌ریزی می‌کنید؟",
      description:
        "ابعاد اتاق یا پلان خود را برای بررسی پروژه برای ما ارسال کنید.",
      whatsappCta: "گفتگو در واتساپ",
      contactCta: "رزرو مشاوره",
    },
    portfolio: {
      kicker: "آرشیو کامل",
      heading: "گالری پروژه‌ها",
      description:
        "تمامی ۱۸ پروژه مسکونی اجراشده در مسقط را بر اساس دسته‌بندی یا محله جستجو و بررسی کنید.",
      allFilter: "همه",
      searchPlaceholder: "جستجو بر اساس نام پروژه یا محله (مثل بوشر، القرم)...",
      showingPrefix: "نمایش",
      showingSuffix: "پروژه",
      emptyHeading: "پروژه‌ای یافت نشد",
      emptyDescription: "عبارت جستجو را پاک کنید یا دسته‌بندی دیگری را انتخاب نمایید.",
      resetFilters: "پاک کردن فیلترها",
      photosUnit: "تصویر",
      viewProject: "مشاهده پروژه",
    },
    detail: {
      breadcrumbHome: "صفحه اصلی",
      breadcrumbProjects: "پروژه‌ها",
      specsHeading: "مشخصات پروژه",
      categoryLabel: "دسته‌بندی",
      locationLabel: "موقعیت",
      dateLabel: "تاریخ اتمام",
      galleryCountLabel: "گالری",
      scopeHeading: "محدوده اجرا",
      materialsHeading: "متریال اصلی",
      whatsappSimilar: "درخواست طرح مشابه در واتساپ",
      whatsappSimilarMessage: (title, location) =>
        `سلام هنر طراحی متمایز، مایل به دریافت مشاوره برای طرحی مشابه پروژه «${title}» (${location}) هستم.`,
      galleryHeading: "تصاویر پروژه",
      openLightboxHint: "برای نمایش تمام‌صفحه روی هر تصویر کلیک کنید",
      relatedHeading: "پروژه‌های مرتبط",
      backToProjects: "بازگشت به گالری",
      notFoundHeading: "پروژه پیدا نشد",
      notFoundDesc: "پروژه مورد نظر در آرشیو ما یافت نشد.",
    },
    lightbox: {
      close: "بستن گالری",
      previous: "تصویر قبلی",
      next: "تصویر بعدی",
      zoomIn: "بزرگ‌نمایی",
      zoomOut: "کوچک‌نمایی",
    },
    contact: {
      kicker: "استودیو مسقط",
      heading: "آغاز گفتگو با ما",
      description:
        "مستقیماً از طریق تماس، واتساپ یا ایمیل با ما در ارتباط باشید یا فرم زیر را برای ارسال فوری درخواست تکمیل کنید.",
      phoneTitle: "تلفن و واتساپ",
      emailTitle: "ایمیل",
      locationTitle: "موقعیت استودیو",
      locationValue: "مسقط، سلطنت عمان",
      instagramTitle: "اینستاگرام",
      hoursLabel: "ساعات کاری",
      hoursValue: "شنبه تا پنج‌شنبه، ۹:۰۰ صبح تا ۸:۰۰ شب",
      formHeading: "فرم درخواست مشاوره پروژه",
      formDescription:
        "فیلدهای زیر را پر کنید تا پیام واتساپ منظم و آماده برای مشاوران طراحی ما ساخته شود.",
      nameLabel: "نام و نام خانوادگی",
      namePlaceholder: "مثال: رضا محمدی",
      areaLabel: "منطقه در مسقط",
      areaPlaceholder: "مثال: تلال مسقط، بوشر، القرم",
      serviceLabel: "نوع خدمت",
      detailsLabel: "توضیحات پروژه",
      detailsPlaceholder: "ابعاد تقریبی فضا، سبک دلخواه، زمان‌بندی یا نیازهای ویژه...",
      submitBtn: "آماده‌سازی پیام واتساپ",
      readyTitle: "درخواست شما آماده ارسال است",
      readyDescription: "برای ارسال مستقیم این متن به تیم ما در واتساپ روی دکمه زیر کلیک کنید.",
      openWhatsAppBtn: "ارسال در واتساپ",
      editInquiryBtn: "ویرایش درخواست",
      validationError: "لطفاً پیش از ادامه، نام و منطقه خود در مسقط را وارد کنید.",
    },
    about: {
      kicker: "درباره استودیو",
      ctaHeading: "تجربه اجرای کلید در دست در مسقط",
      ctaDesc: "گالری پروژه‌های ما را ببینید یا پروژه مسکونی بعدی خود را با معماران ما بررسی کنید.",
      ctaBtn: "مشاهده گالری",
    },
    servicesPage: {
      kicker: "توانمندی‌های استودیو",
      exploreLink: "مشاهده پروژه‌ها",
      inquireLink: "درخواست مشاوره",
    },
    privacy: {
      kicker: "اطلاعات حقوقی",
      lastUpdated: "آخرین به‌روزرسانی: ژانویه ۲۰۲۶",
    },
    footer: {
      description:
        "استودیو تخصصی طراحی داخلی، کابینت و کلوزت سفارشی و اجرای کلید در دست در مسقط، سلطنت عمان از سال ۲۰۱۷.",
      quickLinksHeading: "دسترسی سریع",
      servicesHeading: "تخصص‌ها",
      contactHeading: "ارتباط مستقیم",
      privacyLink: "سیاست حفظ حریم خصوصی",
      copyright: "تمامی حقوق محفوظ است.",
    },
  },
};
