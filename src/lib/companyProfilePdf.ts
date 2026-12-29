import html2canvas from "html2canvas-pro";
import { jsPDF } from "jspdf";
import { STUDIO_MEDIA } from "../assets";
import { BRAND } from "../config";
import { CO_FOUNDERS, CORE_VALUES, SERVICE_OFFERINGS, WHY_CHOOSE_US } from "../data/pages";
import { getNeighborhoods } from "../data/projects";
import { COMPANY_STATS } from "../data/translations";
import type { Language } from "../types";

const A4_WIDTH_PX = 794; // 210mm at 96 DPI
const A4_HEIGHT_PX = 1123; // 297mm at 96 DPI

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  styles: Partial<CSSStyleDeclaration>,
  text?: string
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  Object.assign(node.style, styles);
  if (text !== undefined) node.textContent = text;
  return node;
}

function getFontFamily(lang: Language): string {
  if (lang === "fa") return "'Vazirmatn', 'Cairo', system-ui, sans-serif";
  if (lang === "ar") return "'Cairo', 'IBM Plex Sans Arabic', system-ui, sans-serif";
  return "'Inter', 'Helvetica Neue', Arial, sans-serif";
}

function getDisplayFont(lang: Language): string {
  if (lang === "fa") return "'Vazirmatn', 'Cairo', sans-serif";
  if (lang === "ar") return "'Cairo', 'IBM Plex Sans Arabic', sans-serif";
  return "'Cormorant Garamond', Georgia, serif";
}

function getCopy(lang: Language) {
  if (lang === "ar") {
    return {
      brand: "فن التصميم المتميّز",
      tagline: "ملف الشركة وكتالوج الخدمات · مسقط، سلطنة عُمان",
      coverTitle: "التصميم الداخلي والأعمال الخشبية الفاخرة للفلل والمجالس والمشاريع التجارية",
      coverDesc:
        "منذ عام 2017 في مسقط، نجمع بين الحِرفية الدقيقة والخامات المقاومة لرطوبة ساحل عُمان لتنفيذ مشاريع تسليم مفتاح متكاملة — من التصميم ثلاثي الأبعاد حتى التركيب والضمان.",
      founded: "تأسست عام 2017 · مسقط، عُمان",
      foundersHeading: "المؤسسون المشاركون",
      servicesHeading: "كتالوج الخدمات المتخصصة (12 خدمة)",
      servicesSub: "حلول مصمّمة حسب المقاس للفلل الخاصة، المجالس العربية، الشقق والمكاتب التنفيذية.",
      valuesHeading: "لماذا يختارنا عملاء مسقط؟",
      processHeading: "منهجية التنفيذ المتكاملة",
      processSteps: [
        { num: "01", title: "معاينة وقياس بالليزر", desc: "زيارة مجانية في مسقط مع عينات الخامات ومراجعة التخطيط." },
        { num: "02", title: "تصميم ثلاثي الأبعاد", desc: "اعتماد الألوان والخامات والتقسيمات الداخلية قبل التصنيع." },
        { num: "03", title: "تصنيع دقيق بالورشة", desc: "استخدام MDF مقاوم للرطوبة، PVC، وأطراف PUR العازلة." },
        { num: "04", title: "تركيب نظيف وضمان", desc: "تسليم في الموعد مع ضمان 5 سنوات على الإكسسوارات." },
      ],
      areasHeading: "المناطق التي نخدمها في مسقط",
      timelineHeading: "المدد الزمنية المعتادة",
      timelineItems: [
        "المشاريع الصغيرة (الخزائن، جدران التلفزيون، المداخل، أركان القهوة): من 7 إلى 14 يوم عمل.",
        "مشاريع التجديد المتكاملة للفلل والشقق: من 30 إلى 45 يوم عمل بعد اعتماد التصميم.",
        "تشمل الخامات: MDF مقاوم للرطوبة، PVC، خشب طبيعي، كوارتز، كوريان وإكسسوارات أوروبية.",
      ],
      contactHeading: "التواصل وحجز المعاينة المجانية",
      fileName: "ODA-Company-Profile-AR.pdf",
      pageLabel: (n: number) => `صفحة ${n} من 3`,
    };
  }
  if (lang === "fa") {
    return {
      brand: "هنر طراحی متمایز",
      tagline: "پروفایل شرکت و کاتالوگ خدمات · مسقط، سلطنت عمان",
      coverTitle: "طراحی داخلی، کابینت و اجرای لوکس ویلاها، مجالس و فضاهای تجاری",
      coverDesc:
        "از سال ۲۰۱۷ در مسقط، با ترکیب مهارت دست، یراق‌آلات اروپایی و متریال مقاوم در برابر رطوبت عمان، پروژه‌های طراحی تا اجرای کلید در دست را با استاندارد معماری ارائه می‌دهیم.",
      founded: "تأسیس ۲۰۱۷ · مسقط، عمان",
      foundersHeading: "هم‌بنیان‌گذاران استودیو",
      servicesHeading: "کاتالوگ خدمات تخصصی (۱۲ شاخه)",
      servicesSub: "راهکارهای اختصاصی و سفارشی برای ویلاها، مجالس، آپارتمان‌ها و دفاتر مدیریتی در عمان.",
      valuesHeading: "چرا مشتریان مسقط ما را انتخاب می‌کنند؟",
      processHeading: "فرآیند چهارمرحله‌ای اجرای کلید در دست",
      processSteps: [
        { num: "01", title: "بازدید و اندازه‌گیری لیزری", desc: "بازدید رایگان در مسقط به همراه سمپل واقعی متریال." },
        { num: "02", title: "طراحی سه‌بعدی اختصاصی", desc: "تأیید رنگ، متریال و نورپردازی پیش از شروع ساخت." },
        { num: "03", title: "تولید دقیق کارگاهی", desc: "استفاده از MDF ضد رطوبت، PVC و لبه‌چسبانی ضدآب PUR." },
        { num: "04", title: "نصب تمیز و گارانتی", desc: "تحویل به‌موقع با ۵ سال ضمانت یراق‌آلات آرام‌بند." },
      ],
      areasHeading: "مناطق تحت پوشش در مسقط",
      timelineHeading: "زمان‌بندی معمول اجرا",
      timelineItems: [
        "پروژه‌های کوچک (کمد، تی‌وی وال، دیوار ورودی، کافی‌بار): ۷ تا ۱۴ روز کاری.",
        "بازسازی و اجرای کامل ویلا یا آپارتمان: ۳۰ تا ۴۵ روز کاری پس از تأیید طرح.",
        "متریال قابل انتخاب: MDF ضد رطوبت، PVC، چوب طبیعی، کوارتز، کورین و پروفیل آلومینیوم.",
      ],
      contactHeading: "ارتباط مستقیم و رزرو بازدید رایگان",
      fileName: "ODA-Company-Profile-FA.pdf",
      pageLabel: (n: number) => `صفحه ${n} از ۳`,
    };
  }
  return {
    brand: "Outstanding Design Art",
    tagline: "Company Profile & Services Catalogue · Muscat, Sultanate of Oman",
    coverTitle: "Bespoke Interior Design & Luxury Joinery for Muscat Villas, Majlis & Commercial Spaces",
    coverDesc:
      "Established in Muscat in 2017, Outstanding Design Art delivers end-to-end architectural interiors — combining precision 3D planning, humidity-resistant materials engineered for Oman's coast, and turnkey workshop execution.",
    founded: "Est. 2017 · Muscat, Oman",
    foundersHeading: "Studio Co-Founders",
    servicesHeading: "Specialized Services Catalogue (12 Disciplines)",
    servicesSub: "Tailored cabinetry, wall architecture, and fit-out crafted for villas, Majlis, residences, and executive offices.",
    valuesHeading: "Why Muscat Clients Choose Us",
    processHeading: "Four-Phase Turnkey Execution",
    processSteps: [
      { num: "01", title: "Free Site Visit & Laser Survey", desc: "On-site consultation in Muscat with physical finish samples." },
      { num: "02", title: "3D Concept & Approval", desc: "Detailed visualization of layout, lighting, and material palette." },
      { num: "03", title: "Workshop Fabrication", desc: "Moisture-resistant MDF, PVC, PUR edge-banding & fine hardware." },
      { num: "04", title: "Clean Installation & Warranty", desc: "On-schedule handover backed by 5-year hardware support." },
    ],
    areasHeading: "Neighborhoods Served Across Muscat",
    timelineHeading: "Typical Delivery & Material Specs",
    timelineItems: [
      "Small bespoke projects (closets, TV walls, entrance walls, coffee bars): 7–14 working days.",
      "Full villa or apartment fit-outs & renovations: 30–45 working days after 3D approval.",
      "Material library: Green-core MR-MDF, PVC, solid wood, quartz, Corian, and German-grade hinges.",
    ],
    contactHeading: "Direct Inquiries & Free Site Visit Booking",
    fileName: "ODA-Company-Profile-EN.pdf",
    pageLabel: (n: number) => `Page ${n} of 3`,
  };
}

function createPageShell(
  lang: Language,
  pageNumber: number,
  bgHex: string,
  textHex: string,
  footerLabel: string,
  brandName: string
): { page: HTMLDivElement; body: HTMLDivElement } {
  const isRTL = lang === "ar" || lang === "fa";
  const page = el("div", {
    width: `${A4_WIDTH_PX}px`,
    height: `${A4_HEIGHT_PX}px`,
    backgroundColor: bgHex,
    color: textHex,
    fontFamily: getFontFamily(lang),
    direction: isRTL ? "rtl" : "ltr",
    boxSizing: "border-box",
    position: "relative",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "46px 52px 34px 52px",
  });

  // Top hairline gold bar
  const topBar = el("div", {
    position: "absolute",
    top: "0",
    left: "0",
    right: "0",
    height: "5px",
    backgroundColor: "#C8A24A",
  });
  page.appendChild(topBar);

  const body = el("div", {
    flex: "1",
    display: "flex",
    flexDirection: "column",
  });
  page.appendChild(body);

  // Consistent footer
  const footer = el("div", {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderTop: bgHex === "#0B0D10" ? "1px solid rgba(255,255,255,0.14)" : "1px solid rgba(11,13,16,0.14)",
    paddingTop: "12px",
    marginTop: "18px",
    fontSize: "10.5px",
    color: bgHex === "#0B0D10" ? "rgba(248,246,242,0.58)" : "rgba(11,13,16,0.6)",
  });
  footer.appendChild(el("span", { fontWeight: "600" }, `${brandName}  ·  ${BRAND.phoneDisplay}`));
  footer.appendChild(el("span", {}, footerLabel));
  page.appendChild(footer);

  // Suppress unused param warning
  void pageNumber;

  return { page, body };
}

function buildPage1(lang: Language): HTMLDivElement {
  const c = getCopy(lang);
  const { page, body } = createPageShell(lang, 1, "#0B0D10", "#F8F6F2", c.pageLabel(1), c.brand);

  // Brand header
  const header = el("div", {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottom: "1px solid rgba(200,162,74,0.3)",
    paddingBottom: "22px",
    marginBottom: "28px",
  });

  const logoWrap = el("div", {
    width: "168px",
    height: "94px",
    overflow: "hidden",
    border: "1px solid rgba(200,162,74,0.45)",
    backgroundColor: "#132346",
    flexShrink: "0",
  });
  const logoImg = el("img", {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  });
  logoImg.src = STUDIO_MEDIA.brandLogo;
  logoImg.crossOrigin = "anonymous";
  logoWrap.appendChild(logoImg);

  const metaRight = el("div", {
    textAlign: lang === "en" ? "right" : "left",
  });
  metaRight.appendChild(
    el("div", { fontSize: "11px", color: "#E4C77C", fontWeight: "600", marginBottom: "6px" }, c.founded)
  );
  metaRight.appendChild(
    el("div", { fontSize: "11px", color: "rgba(248,246,242,0.7)", direction: "ltr" }, BRAND.phoneDisplay)
  );
  metaRight.appendChild(
    el("div", { fontSize: "11px", color: "rgba(248,246,242,0.65)", marginTop: "2px" }, BRAND.email)
  );

  header.appendChild(logoWrap);
  header.appendChild(metaRight);
  body.appendChild(header);

  // Hero block
  body.appendChild(
    el("div", { fontSize: "11.5px", color: "#E4C77C", fontWeight: "600", marginBottom: "10px" }, c.tagline)
  );
  body.appendChild(
    el(
      "h1",
      {
        fontFamily: getDisplayFont(lang),
        fontSize: lang === "en" ? "35px" : "29px",
        lineHeight: lang === "en" ? "1.14" : "1.38",
        fontWeight: "600",
        margin: "0 0 16px 0",
        color: "#F8F6F2",
      },
      c.coverTitle
    )
  );
  body.appendChild(
    el(
      "p",
      {
        fontSize: "12.5px",
        lineHeight: "1.75",
        color: "rgba(248,246,242,0.78)",
        margin: "0 0 24px 0",
      },
      c.coverDesc
    )
  );

  // Featured architectural image strip
  const heroImgFrame = el("div", {
    width: "100%",
    height: "210px",
    overflow: "hidden",
    border: "1px solid rgba(255,255,255,0.14)",
    marginBottom: "24px",
    backgroundColor: "#14171D",
  });
  const heroImg = el("img", {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  });
  heroImg.src = STUDIO_MEDIA.heroMuscatSunset;
  heroImg.crossOrigin = "anonymous";
  heroImgFrame.appendChild(heroImg);
  body.appendChild(heroImgFrame);

  // 4 Key Stats Grid
  const statsGrid = el("div", {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "12px",
    marginBottom: "28px",
  });
  for (const stat of COMPANY_STATS) {
    const card = el("div", {
      border: "1px solid rgba(200,162,74,0.3)",
      backgroundColor: "#14171D",
      padding: "14px 12px",
    });
    const valueText = `${stat.prefix ?? ""}${stat.target}${stat.suffix ?? ""}`;
    card.appendChild(
      el(
        "div",
        {
          fontFamily: getDisplayFont(lang),
          fontSize: "26px",
          fontWeight: "600",
          color: "#E4C77C",
          direction: "ltr",
          textAlign: lang === "en" ? "left" : "right",
        },
        valueText
      )
    );
    card.appendChild(
      el(
        "div",
        { fontSize: "10.5px", color: "rgba(248,246,242,0.75)", marginTop: "4px", lineHeight: "1.35" },
        lang === "ar" ? stat.arLabel : lang === "fa" ? stat.faLabel : stat.enLabel
      )
    );
    statsGrid.appendChild(card);
  }
  body.appendChild(statsGrid);

  // Co-Founders section
  body.appendChild(
    el("div", { fontSize: "11px", color: "#E4C77C", fontWeight: "700", marginBottom: "12px" }, c.foundersHeading)
  );
  const foundersGrid = el("div", {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "14px",
  });

  for (const founder of CO_FOUNDERS) {
    const card = el("div", {
      border: "1px solid rgba(255,255,255,0.12)",
      backgroundColor: "#14171D",
      padding: "16px",
      display: "flex",
      gap: "14px",
      alignItems: "flex-start",
    });

    const avatarBox = el("div", {
      width: "64px",
      height: "64px",
      overflow: "hidden",
      border: "1px solid rgba(200,162,74,0.6)",
      flexShrink: "0",
      backgroundColor: "#0B0D10",
    });
    const avatar = el("img", {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      objectPosition: "top center",
      display: "block",
    });
    avatar.src = founder.avatar;
    avatar.crossOrigin = "anonymous";
    avatarBox.appendChild(avatar);

    const textCol = el("div", { flex: "1", minWidth: "0" });
    textCol.appendChild(
      el(
        "div",
        { fontSize: "15px", fontWeight: "600", color: "#F8F6F2" },
        lang === "ar" ? founder.arName : lang === "fa" ? founder.faName : founder.enName
      )
    );
    textCol.appendChild(
      el(
        "div",
        { fontSize: "10px", color: "#E4C77C", fontWeight: "600", marginTop: "3px" },
        lang === "ar" ? founder.arRole : lang === "fa" ? founder.faRole : founder.enRole
      )
    );
    textCol.appendChild(
      el(
        "p",
        {
          fontSize: "10.2px",
          lineHeight: "1.55",
          color: "rgba(248,246,242,0.72)",
          margin: "8px 0 0 0",
        },
        lang === "ar" ? founder.arBio : lang === "fa" ? founder.faBio : founder.enBio
      )
    );

    card.appendChild(avatarBox);
    card.appendChild(textCol);
    foundersGrid.appendChild(card);
  }
  body.appendChild(foundersGrid);

  return page;
}

function buildPage2(lang: Language): HTMLDivElement {
  const c = getCopy(lang);
  const { page, body } = createPageShell(lang, 2, "#F8F6F2", "#0B0D10", c.pageLabel(2), c.brand);

  body.appendChild(
    el("div", { fontSize: "11px", color: "#9A7A2E", fontWeight: "700", marginBottom: "6px" }, c.brand)
  );
  body.appendChild(
    el(
      "h2",
      {
        fontFamily: getDisplayFont(lang),
        fontSize: lang === "en" ? "30px" : "24px",
        fontWeight: "600",
        margin: "0 0 6px 0",
        color: "#0B0D10",
      },
      c.servicesHeading
    )
  );
  body.appendChild(
    el(
      "p",
      {
        fontSize: "11.5px",
        color: "rgba(11,13,16,0.68)",
        margin: "0 0 22px 0",
        lineHeight: "1.5",
      },
      c.servicesSub
    )
  );

  // 12 Services in a clean 2x6 architectural grid
  const grid = el("div", {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px",
  });

  SERVICE_OFFERINGS.forEach((svc, idx) => {
    const card = el("div", {
      border: "1px solid rgba(11,13,16,0.12)",
      backgroundColor: "#FFFFFF",
      padding: "13px 15px",
      display: "flex",
      flexDirection: "column",
      gap: "5px",
    });

    const titleRow = el("div", {
      display: "flex",
      alignItems: "center",
      gap: "8px",
    });
    titleRow.appendChild(
      el(
        "span",
        {
          fontSize: "10.5px",
          fontWeight: "700",
          color: "#9A7A2E",
          direction: "ltr",
        },
        String(idx + 1).padStart(2, "0")
      )
    );
    titleRow.appendChild(
      el(
        "span",
        {
          fontSize: "12.5px",
          fontWeight: "700",
          color: "#0B0D10",
        },
        lang === "ar" ? svc.arTitle : lang === "fa" ? svc.faTitle : svc.enTitle
      )
    );
    card.appendChild(titleRow);

    const summary = lang === "ar" ? svc.arSummary : lang === "fa" ? svc.faSummary : svc.enSummary;
    card.appendChild(
      el(
        "p",
        {
          fontSize: "9.8px",
          lineHeight: "1.5",
          color: "rgba(11,13,16,0.7)",
          margin: "0",
        },
        summary
      )
    );

    const highlights =
      lang === "ar" ? svc.arHighlights : lang === "fa" ? svc.faHighlights : svc.enHighlights;
    if (highlights[0]) {
      card.appendChild(
        el(
          "div",
          {
            fontSize: "9.3px",
            color: "#8A6C26",
            fontWeight: "600",
            marginTop: "2px",
          },
          `· ${highlights[0]}`
        )
      );
    }

    grid.appendChild(card);
  });

  body.appendChild(grid);

  // Bottom strip: Core Values
  const valuesBox = el("div", {
    marginTop: "18px",
    borderTop: "2px solid #C8A24A",
    backgroundColor: "#0B0D10",
    color: "#F8F6F2",
    padding: "16px 18px",
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "12px",
  });
  for (const val of CORE_VALUES) {
    const vCol = el("div", {});
    vCol.appendChild(
      el(
        "div",
        { fontSize: "10.5px", fontWeight: "700", color: "#E4C77C", marginBottom: "4px" },
        lang === "ar" ? val.arTitle : lang === "fa" ? val.faTitle : val.enTitle
      )
    );
    vCol.appendChild(
      el(
        "div",
        { fontSize: "8.8px", lineHeight: "1.45", color: "rgba(248,246,242,0.72)" },
        (lang === "ar" ? val.arDescription : lang === "fa" ? val.faDescription : val.enDescription).slice(0, 96) + "…"
      )
    );
    valuesBox.appendChild(vCol);
  }
  body.appendChild(valuesBox);

  return page;
}

function buildPage3(lang: Language): HTMLDivElement {
  const c = getCopy(lang);
  const { page, body } = createPageShell(lang, 3, "#0B0D10", "#F8F6F2", c.pageLabel(3), c.brand);

  // Section 1: 4-phase turnkey process
  body.appendChild(
    el("div", { fontSize: "11px", color: "#E4C77C", fontWeight: "700", marginBottom: "6px" }, c.brand)
  );
  body.appendChild(
    el(
      "h2",
      {
        fontFamily: getDisplayFont(lang),
        fontSize: lang === "en" ? "29px" : "23px",
        fontWeight: "600",
        margin: "0 0 18px 0",
        color: "#F8F6F2",
      },
      c.processHeading
    )
  );

  const processGrid = el("div", {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px",
    marginBottom: "24px",
  });
  for (const step of c.processSteps) {
    const card = el("div", {
      border: "1px solid rgba(255,255,255,0.12)",
      backgroundColor: "#14171D",
      padding: "16px",
    });
    card.appendChild(
      el("div", { fontSize: "18px", fontWeight: "700", color: "#E4C77C", direction: "ltr", textAlign: lang === "en" ? "left" : "right" }, step.num)
    );
    card.appendChild(
      el("div", { fontSize: "13px", fontWeight: "700", color: "#F8F6F2", marginTop: "6px" }, step.title)
    );
    card.appendChild(
      el("p", { fontSize: "10.5px", lineHeight: "1.6", color: "rgba(248,246,242,0.72)", margin: "5px 0 0 0" }, step.desc)
    );
    processGrid.appendChild(card);
  }
  body.appendChild(processGrid);

  // Section 2: Why choose us + Timeline side by side
  const twoCol = el("div", {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
    marginBottom: "24px",
  });

  const whyBox = el("div", {
    border: "1px solid rgba(200,162,74,0.3)",
    backgroundColor: "#14171D",
    padding: "18px",
  });
  whyBox.appendChild(
    el("div", { fontSize: "13px", fontWeight: "700", color: "#E4C77C", marginBottom: "12px" }, c.valuesHeading)
  );
  for (const reason of WHY_CHOOSE_US[lang]) {
    whyBox.appendChild(
      el(
        "div",
        {
          fontSize: "10.5px",
          lineHeight: "1.6",
          color: "rgba(248,246,242,0.85)",
          marginBottom: "5px",
        },
        `▪  ${reason}`
      )
    );
  }

  const timeBox = el("div", {
    border: "1px solid rgba(255,255,255,0.12)",
    backgroundColor: "#14171D",
    padding: "18px",
  });
  timeBox.appendChild(
    el("div", { fontSize: "13px", fontWeight: "700", color: "#E4C77C", marginBottom: "12px" }, c.timelineHeading)
  );
  for (const item of c.timelineItems) {
    timeBox.appendChild(
      el(
        "div",
        {
          fontSize: "10.5px",
          lineHeight: "1.65",
          color: "rgba(248,246,242,0.82)",
          marginBottom: "10px",
        },
        `•  ${item}`
      )
    );
  }

  twoCol.appendChild(whyBox);
  twoCol.appendChild(timeBox);
  body.appendChild(twoCol);

  // Section 3: Neighborhoods grid
  body.appendChild(
    el("div", { fontSize: "12px", fontWeight: "700", color: "#E4C77C", marginBottom: "10px" }, c.areasHeading)
  );
  const neighborhoods = getNeighborhoods(lang);
  const areasGrid = el("div", {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "8px",
    marginBottom: "26px",
  });
  for (const area of neighborhoods) {
    areasGrid.appendChild(
      el(
        "div",
        {
          border: "1px solid rgba(255,255,255,0.12)",
          backgroundColor: "#14171D",
          padding: "8px 10px",
          fontSize: "10.5px",
          color: "#F8F6F2",
          textAlign: "center",
        },
        area
      )
    );
  }
  body.appendChild(areasGrid);

  // Section 4: Photo duo strip
  const galleryStrip = el("div", {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px",
    marginBottom: "24px",
  });
  for (const imgUrl of [STUDIO_MEDIA.kitchenLuxury, STUDIO_MEDIA.dressingSuite]) {
    const frame = el("div", {
      height: "155px",
      overflow: "hidden",
      border: "1px solid rgba(200,162,74,0.3)",
      backgroundColor: "#14171D",
    });
    const img = el("img", {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
    });
    img.src = imgUrl;
    img.crossOrigin = "anonymous";
    frame.appendChild(img);
    galleryStrip.appendChild(frame);
  }
  body.appendChild(galleryStrip);

  // Section 5: Luxury Contact Callout
  const contactBox = el("div", {
    border: "1px solid rgba(200,162,74,0.55)",
    backgroundColor: "#14171D",
    padding: "20px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "16px",
  });
  const leftContact = el("div", {});
  leftContact.appendChild(
    el("div", { fontSize: "14px", fontWeight: "700", color: "#E4C77C", marginBottom: "6px" }, c.contactHeading)
  );
  leftContact.appendChild(
    el(
      "div",
      { fontSize: "11.5px", color: "#F8F6F2", direction: "ltr", textAlign: lang === "en" ? "left" : "right" },
      `WhatsApp & Call:  ${BRAND.phoneDisplay}`
    )
  );
  leftContact.appendChild(
    el(
      "div",
      { fontSize: "11px", color: "rgba(248,246,242,0.72)", marginTop: "3px", direction: "ltr", textAlign: lang === "en" ? "left" : "right" },
      `Email:  ${BRAND.email}   ·   Instagram:  ${BRAND.instagramHandle}`
    )
  );
  const badge = el("div", {
    backgroundColor: "#C8A24A",
    color: "#0B0D10",
    padding: "10px 18px",
    fontSize: "11.5px",
    fontWeight: "700",
    whiteSpace: "nowrap",
  }, c.founded);
  contactBox.appendChild(leftContact);
  contactBox.appendChild(badge);
  body.appendChild(contactBox);

  return page;
}

async function waitForImages(container: HTMLElement): Promise<void> {
  const imgs = Array.from(container.querySelectorAll("img"));
  await Promise.all(
    imgs.map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete && img.naturalWidth > 0) {
            resolve();
            return;
          }
          const done = () => resolve();
          img.addEventListener("load", done, { once: true });
          img.addEventListener("error", done, { once: true });
          setTimeout(done, 4000);
        })
    )
  );
}

export async function downloadCompanyProfilePdf(lang: Language): Promise<void> {
  const c = getCopy(lang);
  const wrapper = el("div", {
    position: "fixed",
    left: "-99999px",
    top: "0",
    width: `${A4_WIDTH_PX}px`,
    pointerEvents: "none",
    opacity: "1",
    zIndex: "-1",
  });

  const pages = [buildPage1(lang), buildPage2(lang), buildPage3(lang)];
  for (const p of pages) wrapper.appendChild(p);
  document.body.appendChild(wrapper);

  try {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
    await waitForImages(wrapper);

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
      compress: true,
    });

    for (let i = 0; i < pages.length; i++) {
      const canvas = await html2canvas(pages[i], {
        scale: 2,
        useCORS: true,
        allowTaint: false,
        backgroundColor: i === 1 ? "#F8F6F2" : "#0B0D10",
        logging: false,
        width: A4_WIDTH_PX,
        height: A4_HEIGHT_PX,
      });
      const imgData = canvas.toDataURL("image/jpeg", 0.92);
      if (i > 0) pdf.addPage("a4", "portrait");
      pdf.addImage(imgData, "JPEG", 0, 0, 210, 297, undefined, "FAST");
    }

    pdf.save(c.fileName);
  } finally {
    wrapper.remove();
  }
}
