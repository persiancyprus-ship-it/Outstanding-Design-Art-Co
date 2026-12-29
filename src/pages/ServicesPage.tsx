import { ArrowLeft, ArrowRight, Check, ImageIcon, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { STUDIO_MEDIA } from "../assets";
import { ArchitecturalImage } from "../components/ArchitecturalImage";
import { EditableText } from "../components/EditableText";
import { ScrollReveal } from "../components/ScrollReveal";
import { SERVICES_PAGE_COPY, WHY_CHOOSE_US } from "../data/pages";
import { useI18n } from "../lib/i18n";
import { Link } from "../lib/router";
import type { Language } from "../types";

interface ServicesCatalogItem {
  id: string;
  to: string;
  action: "projects" | "contact";
  image?: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
}

const SERVICES_CATALOG_14: ServicesCatalogItem[] = [
  {
    id: "tv-wall-decoration",
    to: "/projects?category=tv-stand",
    action: "projects",
    image: STUDIO_MEDIA.tvWall,
    title: {
      en: "TV Wall Decoration",
      ar: "ديكور جدار التلفزيون",
      fa: "دکوراسیون تی‌وی وال",
    },
    description: {
      en: "Premium TV wall design using wood, marble, lighting and decorative shelving to create a luxury focal point for your living room or bedroom. Ergonomic layout, cable management and modern aesthetics for a clean and stylish media wall.",
      ar: "تصميم فاخر لجدار التلفزيون باستخدام الخشب والرخام والإضاءة والرفوف الديكورية لابتكار نقطة محورية راقية في غرفة المعيشة أو غرفة النوم. تخطيط مريح، وإدارة مخفية للأسلاك، ولمسات عصرية للحصول على جدار وسائط أنيق ومرتب.",
      fa: "طراحی لوکس دیوار تلویزیون با چوب، مرمر، نورپردازی و قفسه‌های دکوراتیو برای خلق نقطه کانونی در نشیمن یا اتاق خواب، با چیدمان ارگونومیک و مدیریت مخفی کابل.",
    },
  },
  {
    id: "dressing-room",
    to: "/projects?category=dressing-room",
    action: "projects",
    image: STUDIO_MEDIA.dressingSuite,
    title: {
      en: "Dressing Room",
      ar: "غرفة الملابس",
      fa: "اتاق لباس (واک‌این کلوزت)",
    },
    description: {
      en: "Modern and luxurious dressing room design in Oman using premium materials and smart lighting to maximize elegance, storage and functionality. Customized minimalist, modern or classic layout aligned with your home interior style for a stunning and organized walk-in closet.",
      ar: "تصميم غرفة ملابس حديثة وفاخرة في عُمان باستخدام مواد عالية الجودة وإضاءة ذكية لزيادة الأناقة، التخزين، والعملية. تخطيط مخصّص بنمط عصري، بسيط أو كلاسيكي بما يتناسق مع طابع منزلك، للحصول على غرفة ملابس منظمة ومبهرة.",
      fa: "طراحی اتاق لباس مدرن و لوکس در عمان با متریال درجه‌یک و نورپردازی هوشمند، با چیدمان مینیمال، مدرن یا کلاسیک هماهنگ با سبک داخلی خانه شما.",
    },
  },
  {
    id: "girls-room-decoration",
    to: "/projects?category=girls-room",
    action: "projects",
    image: STUDIO_MEDIA.girlsRoom,
    title: {
      en: "Girls Room Decoration",
      ar: "ديكور غرف البنات",
      fa: "دکوراسیون اتاق دخترانه",
    },
    description: {
      en: "Exclusive bed and headboard decoration using feature wall panels, hidden lighting, luxury fabrics and textures to create a calm, hotel-style bedroom. Color, material and concept coordination for maximum comfort, elegance and relaxation.",
      ar: "ديكور حصري للسرير ولوح الرأس باستخدام ألواح الجدار المميّزة، والإضاءة المخفية، والأقمشة الفاخرة، والخامات الراقية لابتكار غرفة نوم هادئة بطابع الفنادق. تنسيق الألوان والمواد والمفهوم لتحقيق أعلى درجات الراحة والأناقة والاسترخاء.",
      fa: "دکوراسیون اختصاصی تخت و تاج تخت با پنل‌های دیواری، نورپردازی مخفی و پارچه‌های لوکس برای خلق اتاق خوابی آرام با سبک هتلی و هماهنگی کامل رنگ و متریال.",
    },
  },
  {
    id: "makeup-table",
    to: "/contact",
    action: "contact",
    title: {
      en: "Makeup Table",
      ar: "طاولة المكياج",
      fa: "میز آرایش",
    },
    description: {
      en: "Luxury makeup vanity design with Hollywood lighting, decorative mirrors and organized drawers for an elegant personal beauty corner. Customizable in glamorous, modern or minimal aesthetics for a stylish and feminine space.",
      ar: "تصميم فاخر لطاولة المكياج مع إضاءة هوليوودية، مرايا ديكورية وأدراج منظمة لابتكار زاوية جمال أنيقة وشخصية. قابلة للتخصيص بأسلوب راقٍ، عصري أو بسيط للحصول على مساحة أنثوية أنيقة ومميزة.",
      fa: "طراحی لوکس میز آرایش با نورپردازی هالیوودی، آینه‌های دکوراتیو و کشوهای منظم، قابل سفارشی‌سازی در سبک‌های گلامور، مدرن یا مینیمال.",
    },
  },
  {
    id: "pantry",
    to: "/contact",
    action: "contact",
    title: {
      en: "Pantry",
      ar: "مخزن المطبخ (بانتري)",
      fa: "پنتری آشپزخانه",
    },
    description: {
      en: "Smart pantry layout and organization for efficient storage of food items, containers and kitchen tools with maximum space optimization. High-quality shelving, labeling and lighting for a clean, stylish and practical pantry room.",
      ar: "تخطيط وتنظيم ذكي للبانتري لضمان تخزين فعّال للمواد الغذائية والحاويات وأدوات المطبخ مع أفضل استغلال للمساحات. رفوف عالية الجودة، وعلامات تنظيمية، وإضاءة مناسبة للحصول على غرفة بانتري نظيفة، أنيقة وعملية.",
      fa: "چیدمان و ساماندهی هوشمند پنتری برای نگهداری بهینه مواد غذایی و ابزار آشپزخانه با قفسه‌بندی باکیفیت و نورپردازی کاربردی.",
    },
  },
  {
    id: "coffee-bar-decoration",
    to: "/projects?category=coffee-bar",
    action: "projects",
    image: STUDIO_MEDIA.coffeeBarLuxury,
    title: {
      en: "Coffee Bar Decoration",
      ar: "ديكور ركن القهوة",
      fa: "دکوراسیون کافی‌بار",
    },
    description: {
      en: "Custom home coffee bar design in modern, industrial or minimal styles to create a cozy and stylish personal café corner at home or office. Decorative shelves, counter design, lighting and accessories for a warm and professional coffee experience.",
      ar: "تصميم بار قهوة منزلي مخصّص بأسلوب عصري، صناعي أو بسيط، لابتكار زاوية مقهى دافئة وأنيقة في المنزل أو المكتب. رفوف ديكورية، تصميم الكاونتر، الإضاءة والإكسسوارات لتجربة قهوة مريحة واحترافية.",
      fa: "طراحی کافی‌بار خانگی سفارشی در سبک‌های مدرن، صنعتی یا مینیمال با قفسه‌های دکوراتیو، کانتر و نورپردازی گرم برای خانه یا دفتر کار.",
    },
  },
  {
    id: "room-decoration",
    to: "/contact",
    action: "contact",
    title: {
      en: "Room Decoration",
      ar: "ديكور الغرف",
      fa: "دکوراسیون اتاق",
    },
    description: {
      en: "Complete room decoration based on lifestyle, layout, lighting and color psychology to deliver comfort and modern interior elegance. Tailored and trend-focused styling inspired by international interior design standards.",
      ar: "ديكور كامل للغرفة يعتمد على أسلوب الحياة، توزيع الأثاث، الإضاءة وعلم نفس الألوان لتوفير الراحة والأناقة العصرية في التصميم الداخلي. تصميم مُخصّص مستلهم من أحدث معايير الديكور العالمية وبأسلوب متناسق ومواكب للترند.",
      fa: "دکوراسیون کامل اتاق بر اساس سبک زندگی، چیدمان، نورپردازی و روان‌شناسی رنگ برای خلق فضایی راحت و مدرن مطابق با استانداردهای بین‌المللی طراحی داخلی.",
    },
  },
  {
    id: "bookshelves",
    to: "/contact",
    action: "contact",
    title: {
      en: "Bookshelves",
      ar: "رفوف الكتب",
      fa: "کتابخانه و قفسه کتاب",
    },
    description: {
      en: "Customized bookshelf and decorative wall shelving designed with wood, marble and premium finishes for living rooms, offices and Majlis. Minimal, modern and illuminated shelving concepts to create an inspiring and functional reading space.",
      ar: "رفوف كتب مخصّصة ورفوف حائط ديكورية مصممة باستخدام الخشب، الرخام والتشطيبات الفاخرة لتناسب غرف المعيشة، المكاتب والمجالس. تصاميم بسيطة، عصرية ومضاءة لابتكار مساحة قراءة ملهمة وعملية.",
      fa: "طراحی و ساخت کتابخانه و قفسه‌های دکوراتیو دیواری با چوب، مرمر و پرداخت‌های ممتاز برای نشیمن، دفتر کار و مجلس، با نورپردازی مدرن و کاربردی.",
    },
  },
  {
    id: "entrance-wall-decoration",
    to: "/projects?category=entrance-wall",
    action: "projects",
    image: STUDIO_MEDIA.entranceLuxury,
    title: {
      en: "Entrance Wall Decoration",
      ar: "ديكور جدار المدخل",
      fa: "دکوراسیون دیوار ورودی",
    },
    description: {
      en: "Luxury entrance wall styling using mirrors, wall panels, marble, wood and linear lighting to create a powerful first impression for guests. Concept design aligned with full interior theme to enhance visual identity and home value.",
      ar: "تصميم فاخر لجدار المدخل باستخدام المرايا، ألواح الجدران، الرخام، الخشب والإضاءة الخطية لابتكار انطباع أول قوي للضيوف. تصميم متناسق مع هوية الديكور الداخلي بالكامل لتعزيز الجاذبية البصرية وقيمة المنزل.",
      fa: "طراحی لوکس دیوار ورودی با آینه، پنل‌های دیواری، مرمر، چوب و نورپردازی خطی هماهنگ با سبک کلی خانه برای ایجاد اولین جلوه ماندگار.",
    },
  },
  {
    id: "kitchen-cabinets",
    to: "/projects?category=kitchen-cabinets",
    action: "projects",
    image: STUDIO_MEDIA.kitchenLuxury,
    title: {
      en: "Kitchen Cabinets",
      ar: "خزائن المطبخ",
      fa: "کابینت آشپزخانه",
    },
    description: {
      en: "Modern and luxury kitchen interior design in Oman with ergonomic planning, moisture-resistant materials and intelligent storage solutions. Available in modern, minimal and classic luxury styles with professional lighting and functional layout concepts.",
      ar: "تصميم داخلي عصري وفاخر للمطابخ في عُمان مع تخطيط عملي، مواد مقاومة للرطوبة، وحلول تخزين ذكية. متوفر بأساليب عصرية، بسيطة، وكلاسيكية فاخرة مع إضاءة احترافية ومخططات عملية تضمن وظيفة عالية وأناقة مميزة.",
      fa: "طراحی و اجرای کابینت آشپزخانه مدرن و لوکس در عمان با برنامه‌ریزی ارگونومیک، متریال مقاوم در برابر رطوبت و ذخیره‌سازی هوشمند در سبک‌های مدرن، مینیمال و کلاسیک.",
    },
  },
  {
    id: "closet",
    to: "/projects?category=closet",
    action: "projects",
    image: STUDIO_MEDIA.closetLuxury,
    title: {
      en: "Closet",
      ar: "الخزانة (كلوزِت)",
      fa: "کلوزت و کمد دیواری",
    },
    description: {
      en: "Discover custom closet and dressing room designs crafted to maximize storage, elevate organization, and add a touch of luxury to your home. Our modern layouts, premium materials, and smart lighting solutions transform any space into a functional, elegant, and personalized walk-in closet experience in Oman.",
      ar: "اكتشف تصاميم خزائن وغرف ملابس مخصّصة بعناية لزيادة مساحة التخزين، تحسين التنظيم، وإضافة لمسة من الفخامة إلى منزلك. مخططاتنا العصرية، وموادنا الفاخرة، وحلول الإضاءة الذكية تحول أي مساحة إلى تجربة خزانة وغرفة ملابس عملية، أنيقة وشخصية في عُمان.",
      fa: "طراحی کمد و کلوزت‌های سفارشی برای افزایش ظرفیت ذخیره‌سازی و نظم با چیدمان مدرن، متریال ممتاز و نورپردازی هوشمند در عمان.",
    },
  },
  {
    id: "boys-room-decoration",
    to: "/projects?category=boys-room",
    action: "projects",
    image: STUDIO_MEDIA.boysRoom,
    title: {
      en: "Boys Room Decoration",
      ar: "ديكور غرف الأولاد",
      fa: "دکوراسیون اتاق پسرانه",
    },
    description: {
      en: "Create a stylish and functional boys’ room designed for comfort, creativity, and everyday living. From smart layouts and modern colors to customized furniture and playful décor elements, we transform each space into a unique room that perfectly reflects your child’s personality and lifestyle in Oman.",
      ar: "تصميم غرفة أولاد عصرية وعملية تجمع بين الراحة والإبداع والملاءمة للحياة اليومية. من التخطيطات الذكية والألوان الحديثة إلى الأثاث المخصّص والعناصر الديكورية المبهجة، نحول كل غرفة إلى مساحة فريدة تعكس شخصية طفلك وأسلوب حياته في عُمان.",
      fa: "طراحی اتاق پسرانه شیک و کاربردی با چیدمان هوشمند، رنگ‌های مدرن و مبلمان سفارشی متناسب با شخصیت و سبک زندگی فرزند شما در عمان.",
    },
  },
  {
    id: "living-room-majlis-decoration",
    to: "/contact",
    action: "contact",
    title: {
      en: "Living Room & Majlis Decoration",
      ar: "تصميم ديكور الصالة والمجلس",
      fa: "دکوراسیون نشیمن و مجلس",
    },
    description: {
      en: "Luxury Majlis and Arabic living room decoration in Oman combining modern elegance with authentic cultural design for premium guest reception. Rich fabrics, warm lighting, royal seating and artistic detailing inspired by traditional Arabian hospitality.",
      ar: "ديكور فاخر للمجلس والصالة بأسلوب عربي يجمع بين الأناقة العصرية واللمسات الثقافية الأصيلة في عُمان، ليمنحك مساحة راقية لاستقبال الضيوف. أقمشة فاخرة، إضاءة دافئة، جلسات ملكية وتفاصيل فنية مستوحاة من الضيافة العربية التقليدية.",
      fa: "دکوراسیون لوکس مجلس و نشیمن عربی در عمان با ترکیب ظرافت مدرن و اصالت فرهنگی، پارچه‌های فاخر، نورپردازی گرم و جزئیات هنری الهام‌گرفته از مهمان‌نوازی عربی.",
    },
  },
  {
    id: "ceiling-decoration",
    to: "/contact",
    action: "contact",
    title: {
      en: "Ceiling Decoration",
      ar: "تصميم الأسقف",
      fa: "دکوراسیون سقف",
    },
    description: {
      en: "Modern ceiling design using gypsum boards, hidden LED lighting, 3D ceiling concepts and wooden elements for a luxury visual finish. Designed to match interior theme and improve lighting distribution and architectural aesthetics.",
      ar: "تصميم سقف عصري باستخدام الجبس بورد، إضاءة LED مخفية، أفكار سقف ثلاثية الأبعاد، وعناصر خشبية للحصول على لمسة بصرية فاخرة. يتم تصميمه ليتناسق مع هوية الديكور الداخلي وتحسين توزيع الإضاءة والجمالية المعمارية.",
      fa: "طراحی سقف مدرن با گچ‌برگ (کناف)، نور مخفی LED، طرح‌های سه‌بعدی و المان‌های چوبی هماهنگ با سبک داخلی و توزیع نور فضا.",
    },
  },
];

const SERVICES_FAQS: {
  question: Record<Language, string>;
  answer: Record<Language, string>;
}[] = [
  {
    question: {
      en: "How is the project cost calculated?",
      ar: "كيف يتم حساب تكلفة المشروع؟",
      fa: "هزینه پروژه چگونه محاسبه می‌شود؟",
    },
    answer: {
      en: "The cost is determined based on the size and scope of work, the materials selected and the complexity of the design. After the site visit, we provide a transparent and detailed quotation.",
      ar: "تُحدَّد التكلفة بناءً على مساحة المشروع ونطاق العمل، والمواد المُختارة، ودرجة تعقيد التصميم. وبعد زيارة الموقع، نقدّم عرض سعر واضحًا ومفصّلًا.",
      fa: "هزینه بر اساس متراژ و محدوده کار، متریال انتخابی و پیچیدگی طراحی تعیین می‌شود. پس از بازدید از محل، پیش‌فاکتور شفاف و دقیق ارائه می‌گردد.",
    },
  },
  {
    question: {
      en: "How long does a typical project take?",
      ar: "كم يستغرق تنفيذ المشروع عادةً؟",
      fa: "زمان اجرای معمول یک پروژه چقدر است؟",
    },
    answer: {
      en: "Please contact us for the estimated timeline.",
      ar: "يرجى التواصل معنا لمعرفة المدة المتوقعة.",
      fa: "لطفاً برای اطلاع از زمان‌بندی دقیق با ما تماس بگیرید.",
    },
  },
  {
    question: {
      en: "Do you provide 3D designs before starting the project?",
      ar: "هل تقدمون تصاميم ثلاثية الأبعاد قبل بدء التنفيذ؟",
      fa: "آیا پیش از شروع پروژه طرح سه‌بعدی ارائه می‌دهید؟",
    },
    answer: {
      en: "Please contact us for details.",
      ar: "يرجى التواصل معنا للتفاصيل.",
      fa: "لطفاً برای جزئیات با ما تماس بگیرید.",
    },
  },
];

export function ServicesPage() {
  const { t, lang, isRTL } = useI18n();
  const copy = SERVICES_PAGE_COPY[lang];
  const DirArrow = isRTL ? ArrowLeft : ArrowRight;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const seeProjectsLabel =
    lang === "ar" ? "عرض المشاريع" : lang === "fa" ? "مشاهده پروژه‌ها" : "See projects";
  const contactUsLabel =
    lang === "ar" ? "اتصل بنا" : lang === "fa" ? "تماس با ما" : "Contact us";
  const whatWeDoHeading =
    lang === "ar" ? "ماذا نقدّم" : lang === "fa" ? "خدمات ما" : "What We Do";
  const photoPendingLabel =
    lang === "ar" ? "الصورة قريباً" : lang === "fa" ? "تصویر به‌زودی" : "Photo coming soon";
  const contactNowLabel =
    lang === "ar"
      ? "تواصل معنا الآن"
      : lang === "fa"
        ? "همین حالا با ما تماس بگیرید"
        : "Contact Us Now";

  return (
    <div className="min-h-screen bg-[#0B0D10] pt-36 sm:pt-40">
      {/* Header */}
      <section className="relative border-b border-white/10 pb-14">
        <div className="pointer-events-none absolute inset-0 bg-dot-grid-subtle opacity-40" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.14em] text-[#E4C77C]">
            <EditableText
              cmsKey={`${lang}:servicesPage.kicker`}
              fallback={t.servicesPage.kicker}
              label="Services Page Kicker"
            />
          </p>
          <h1 className="font-editorial mt-3 text-4xl font-medium text-[#F8F6F2] sm:text-5xl">
            <EditableText
              cmsKey={`${lang}:servicesPage.title`}
              fallback={copy.title}
              label="Services Page Title"
            />
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#E4C77C]/90">
            <EditableText
              cmsKey={`${lang}:servicesPage.subtitle`}
              fallback={copy.subtitle}
              label="Services Page Subtitle"
            />
          </p>
        </div>
      </section>

      {/* What We Do — 14 Service Cards, Light Background (#F5F4F1), 3 cols desktop / 2 tablet / 1 mobile */}
      <section className="bg-[#F5F4F1] py-14 text-[#1C1B1A] sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-10 text-center">
            <div className="mx-auto h-px w-12 bg-[#8A6920]" aria-hidden="true" />
            <h2 className="font-editorial mt-4 text-3xl font-medium tracking-tight text-[#1C1B1A] sm:text-4xl">
              {whatWeDoHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES_CATALOG_14.map((service, idx) => {
              const title = service.title[lang];
              const description = service.description[lang];

              return (
                <ScrollReveal key={service.id} delay={(idx % 3) * 45} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#1C1B1A]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7A5C1E]/40 hover:shadow-md">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECEAE4]">
                      {service.image ? (
                        <ArchitecturalImage
                          src={service.image}
                          cmsKey={`services-card:${service.id}`}
                          alt={title}
                          fallbackLabel={title}
                          className="h-full w-full"
                          imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 border-b border-[#1C1B1A]/10 bg-[#ECEAE4] px-6 text-center text-[#1C1B1A]/50">
                          <ImageIcon className="h-7 w-7 text-[#7A5C1E]/60" aria-hidden="true" />
                          <span className="text-xs font-medium tracking-wide">
                            {photoPendingLabel}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <h2 className="font-editorial text-xl font-medium leading-tight text-[#1C1B1A] transition-colors duration-300 group-hover:text-[#7A5C1E] sm:text-2xl">
                        <EditableText
                          cmsKey={`${lang}:service14.${service.id}.title`}
                          fallback={title}
                          label={`Service Title: ${title}`}
                        />
                      </h2>

                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#1C1B1A]/75">
                        <EditableText
                          cmsKey={`${lang}:service14.${service.id}.desc`}
                          fallback={description}
                          label={`Service Description: ${title}`}
                          multiline
                        />
                      </p>

                      <div className="mt-5 pt-4 border-t border-[#1C1B1A]/10">
                        <Link
                          to={service.to}
                          className={
                            service.action === "projects"
                              ? "inline-flex h-10 items-center gap-2 rounded-full border border-[#7A5C1E] bg-transparent px-5 text-xs font-semibold text-[#7A5C1E] transition-colors duration-300 hover:bg-[#7A5C1E] hover:text-white ltr:uppercase ltr:tracking-[0.12em]"
                              : "inline-flex h-10 items-center gap-2 rounded-full border border-[#1C1B1A]/30 bg-transparent px-5 text-xs font-semibold text-[#1C1B1A] transition-colors duration-300 hover:bg-[#1C1B1A] hover:text-white ltr:uppercase ltr:tracking-[0.12em]"
                          }
                        >
                          <span>
                            {service.action === "projects" ? seeProjectsLabel : contactUsLabel}
                          </span>
                          <DirArrow className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions + Contact Us Now */}
      <section className="border-y border-[#1C1B1A]/10 bg-white py-14 text-[#1C1B1A] sm:py-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center">
            <div className="mx-auto h-px w-12 bg-[#8A6920]" aria-hidden="true" />
            <h2 className="font-editorial mt-4 text-3xl font-medium tracking-tight text-[#1C1B1A] sm:text-4xl">
              {lang === "ar"
                ? "الأسئلة الشائعة"
                : lang === "fa"
                  ? "پرسش‌های متداول"
                  : "Frequently Asked Questions"}
            </h2>
          </div>

          <div className="mt-8 divide-y divide-[#1C1B1A]/12 border-y border-[#1C1B1A]/12">
            {SERVICES_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question.en}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-4 py-5 text-start transition-colors hover:text-[#7A5C1E]"
                  >
                    <span className="font-editorial text-lg font-medium text-[#1C1B1A] transition-colors group-hover:text-[#7A5C1E] sm:text-xl">
                      {item.question[lang]}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#8A6920]/40 text-[#7A5C1E] transition-colors group-hover:border-[#7A5C1E] group-hover:bg-[#7A5C1E] group-hover:text-white">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-5 pe-10 text-sm leading-relaxed text-[#1C1B1A]/80 sm:text-base">
                      {item.answer[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/contact"
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#7A5C1E] px-8 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#5E4616]"
            >
              <span>{contactNowLabel}</span>
              <DirArrow className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Light Editorial Section: Our Services + MID Logo Card & Why Choose Our Services */}
      <section className="bg-[#F5F4F1] py-16 text-[#1C1B1A] sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <div className="mx-auto h-px w-12 bg-[#8A6920]" aria-hidden="true" />
              <h2 className="font-editorial mt-5 text-3xl font-medium tracking-tight text-[#1C1B1A] sm:text-5xl">
                Our Services
              </h2>
              <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#1C1B1A]/85 sm:text-base">
                <p>
                  We specialize in premium interior design and decoration services in Oman, offering
                  customized solutions for luxury homes, villas, majlis, apartments and commercial
                  spaces.
                </p>
                <p>
                  From dressing room design, modern kitchen interior, bed and headboard decoration,
                  TV wall design, entrance wall styling, coffee bar and pantry setup, bookshelf and
                  home library design, room decoration, bathroom interior and ceiling design, we
                  focus on creating functional, high-end and visually captivating spaces tailored to
                  each client’s lifestyle.
                </p>
                <p>
                  With professional material selection, smart storage planning, modern lighting
                  techniques and trend-based concepts, we transform every area into a unique and
                  luxurious masterpiece that reflects elegance, comfort and modern living standards
                  in Oman.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <div className="mt-14 grid items-center gap-10 border-t border-[#1C1B1A]/12 pt-12 md:grid-cols-12 md:gap-12">
              {/* MID Logo Card */}
              <div className="md:col-span-5">
                <div className="mx-auto max-w-sm overflow-hidden rounded-xl border border-[#8A6920]/45 bg-[#12203F] p-5 shadow-md sm:p-6">
                  <img
                    src={STUDIO_MEDIA.brandLogo}
                    alt="MID — Outstanding Design Art"
                    className="h-auto w-full object-contain"
                  />
                </div>
              </div>

              {/* Why Choose Our Services? List */}
              <div className="md:col-span-7">
                <h3 className="font-editorial text-2xl font-medium tracking-tight text-[#1C1B1A] sm:text-4xl">
                  {lang === "ar"
                    ? "لماذا تختار خدماتنا؟"
                    : lang === "fa"
                      ? "چرا خدمات ما را انتخاب کنید؟"
                      : "Why Choose Our Services?"}
                </h3>
                <div className="mt-3 h-0.5 w-12 bg-[#8A6920]" aria-hidden="true" />
                <ul className="mt-6 space-y-3.5">
                  {WHY_CHOOSE_US[lang].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#1C1B1A]/90 sm:text-base"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#8A6920]/40 bg-[#8A6920]/10 text-[#7A5C1E]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
