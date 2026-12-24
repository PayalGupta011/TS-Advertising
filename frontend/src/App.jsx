import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { SiteProvider } from "./context/SiteContext";
import { AuthProvider } from "./context/AuthContext";
import ErrorBoundary, { isChunkLoadError, reloadOnceForChunkError } from "./components/common/ErrorBoundary";
import badgeLogo from "./assets/ts-logo-badge.png";

import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";
import ProtectedRoute from "./admin/ProtectedRoute";
import { RESOURCE_CONFIGS } from "./admin/resourceConfigs";

// Eagerly loaded core public pages so nav clicks never flash white or fail on chunk loads
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import PortfolioPage from "./pages/PortfolioPage";
import ClientsPage from "./pages/ClientsPage";
import ContactPage from "./pages/ContactPage";
import GetQuotePage from "./pages/GetQuotePage";

function lazyWithRetry(importer) {
  return lazy(async () => {
    try {
      return await importer();
    } catch (err) {
      if (isChunkLoadError(err)) {
        await new Promise((resolve) => setTimeout(resolve, 250));
        try {
          return await importer();
        } catch (retryErr) {
          reloadOnceForChunkError();
          throw retryErr;
        }
      }
      throw err;
    }
  });
}

// Secondary & Admin routes lazy-loaded with automatic stale-chunk retry
const ProjectDetailPage = lazyWithRetry(() => import("./pages/ProjectDetailPage"));
const ClientDetailPage = lazyWithRetry(() => import("./pages/ClientDetailPage"));
const CaseStudiesPage = lazyWithRetry(() => import("./pages/CaseStudiesPage"));
const CaseStudyDetailPage = lazyWithRetry(() => import("./pages/CaseStudyDetailPage"));
const BlogPage = lazyWithRetry(() => import("./pages/BlogPage"));
const BlogDetailPage = lazyWithRetry(() => import("./pages/BlogDetailPage"));

const AdminLoginPage = lazyWithRetry(() => import("./admin/AdminLoginPage"));
const AdminOverviewPage = lazyWithRetry(() => import("./admin/AdminOverviewPage"));
const AdminEnquiriesPage = lazyWithRetry(() => import("./admin/AdminEnquiriesPage"));
const AdminMediaPage = lazyWithRetry(() => import("./admin/AdminMediaPage"));
const AdminSettingsPages = lazyWithRetry(() => import("./admin/AdminSettingsPages"));
const ResourceManager = lazyWithRetry(() => import("./admin/components/ResourceManager"));

function PageLoader() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center px-6 bg-gradient-to-br from-white via-[#FDFCFF] to-[#F4EFFF]">
      <div className="relative w-24 h-24 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#A78BFA]/70 animate-[spin_10s_linear_infinite]" />
        <div className="absolute inset-1.5 rounded-full border-[3px] border-[#E9E5FF] border-t-[#6D28D9] border-r-[#6254E8] animate-spin" />
        <div className="w-14 h-14 rounded-full bg-white border border-[#DCD2FF] shadow-[0_12px_30px_-8px_rgba(98,84,232,0.35)] flex items-center justify-center p-2">
          <img src={badgeLogo} alt="TS Advertising" className="w-full h-full object-contain" />
        </div>
      </div>

      <p className="mt-5 text-sm font-extrabold uppercase tracking-[0.22em] text-[#14102B]">
        TS Advertising
      </p>
      <div className="mt-3 w-44 h-1.5 rounded-full bg-[#E9E5FF] overflow-hidden">
        <div className="w-2/5 h-full rounded-full bg-gradient-to-r from-[#6D28D9] to-[#6254E8] ts-loader-bar" />
      </div>
      <p className="mt-2.5 text-xs font-medium text-[#706B8E]">
        Loading digital experience...
      </p>
    </div>
  );
}

function safeScrollTop() {
  try {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  } catch {
    window.scrollTo(0, 0);
  }
}

function ScrollToTop() {
  const { pathname, search, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    safeScrollTop();
    const rafId = requestAnimationFrame(safeScrollTop);
    return () => cancelAnimationFrame(rafId);
  }, [pathname, search, hash, key]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ErrorBoundary>
        <AuthProvider>
          <SiteProvider>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                {/* Public Agency Website */}
                <Route element={<PublicLayout />}>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="/services/:slug" element={<ServiceDetailPage />} />
                  <Route path="/portfolio" element={<PortfolioPage />} />
                  <Route path="/portfolio/:slug" element={<ProjectDetailPage />} />
                  <Route path="/clients" element={<ClientsPage />} />
                  <Route path="/clients/:slug" element={<ClientDetailPage />} />
                  <Route path="/case-studies" element={<CaseStudiesPage />} />
                  <Route path="/case-studies/:slug" element={<CaseStudyDetailPage />} />
                  <Route path="/blog" element={<BlogPage />} />
                  <Route path="/blog/:slug" element={<BlogDetailPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/get-a-quote" element={<GetQuotePage />} />
                </Route>

                {/* Admin Auth */}
                <Route path="/admin/login" element={<AdminLoginPage />} />

                {/* Protected Admin Dashboard */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<AdminOverviewPage />} />
                    <Route path="enquiries" element={<AdminEnquiriesPage />} />
                    <Route path="services" element={<ResourceManager config={RESOURCE_CONFIGS.services} />} />
                    <Route path="clients" element={<ResourceManager config={RESOURCE_CONFIGS.clients} />} />
                    <Route path="portfolio" element={<ResourceManager config={RESOURCE_CONFIGS.projects} />} />
                    <Route path="case-studies" element={<ResourceManager config={RESOURCE_CONFIGS.caseStudies} />} />
                    <Route path="testimonials" element={<ResourceManager config={RESOURCE_CONFIGS.testimonials} />} />
                    <Route path="blogs" element={<ResourceManager config={RESOURCE_CONFIGS.blogs} />} />
                    <Route path="team" element={<ResourceManager config={RESOURCE_CONFIGS.team} />} />
                    <Route path="media" element={<AdminMediaPage />} />
                    <Route path="content" element={<AdminSettingsPages mode="content" />} />
                    <Route path="seo" element={<AdminSettingsPages mode="seo" />} />
                    <Route path="settings" element={<AdminSettingsPages mode="settings" />} />
                  </Route>
                </Route>

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </SiteProvider>
        </AuthProvider>
      </ErrorBoundary>
    </BrowserRouter>
  );
}
