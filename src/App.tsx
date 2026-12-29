import { useEffect } from "react";
import { AdminOverlays } from "./components/AdminOverlays";
import { DesignConsultantWidget } from "./components/DesignConsultantWidget";
import { FloatingActions } from "./components/FloatingActions";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { CmsProvider, useCms } from "./lib/cms";
import { I18nProvider } from "./lib/i18n";
import { RouterProvider, useRouter } from "./lib/router";
import { AboutPage } from "./pages/AboutPage";
import { BlogPage } from "./pages/BlogPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { RefundPolicyPage } from "./pages/RefundPolicyPage";
import { ServicesPage } from "./pages/ServicesPage";
import { StudioPage } from "./pages/StudioPage";

function AppShell() {
  const { pathname, navigate } = useRouter();
  const { setAdminMode, setDashboardOpen } = useCms();

  useEffect(() => {
    if (pathname === "/admin") {
      setAdminMode(true);
      setDashboardOpen(true);
      navigate("/", { replace: true, preserveScroll: true });
    }
  }, [pathname, navigate, setAdminMode, setDashboardOpen]);

  let page = <HomePage />;
  if (pathname === "/projects") {
    page = <ProjectsPage />;
  } else if (pathname.startsWith("/projects/")) {
    const slug = decodeURIComponent(pathname.replace("/projects/", ""));
    page = <ProjectDetailPage slug={slug} />;
  } else if (pathname === "/services") {
    page = <ServicesPage />;
  } else if (pathname === "/studio") {
    page = <StudioPage />;
  } else if (pathname === "/about") {
    page = <AboutPage />;
  } else if (pathname === "/contact") {
    page = <ContactPage />;
  } else if (pathname === "/privacy-policy") {
    page = <PrivacyPage />;
  } else if (pathname === "/refund-and-returns-policy") {
    page = <RefundPolicyPage />;
  } else if (pathname === "/blog") {
    page = <BlogPage />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#090A0D] text-[#F5F2EB]">
      <Navbar />
      <main className="flex-1">{page}</main>
      <Footer />
      <FloatingActions />
      <DesignConsultantWidget />
      <AdminOverlays />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <CmsProvider>
        <I18nProvider>
          <AppShell />
        </I18nProvider>
      </CmsProvider>
    </RouterProvider>
  );
}
