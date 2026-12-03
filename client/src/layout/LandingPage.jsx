// pages/LandingPage.jsx

import Footer from "./Footer";
// Global stylesheets are loaded eagerly (same order as before code-splitting): these
// files share class names with the home page, so deferring them changes its layout.
import "../CSS/Body.css";
import "../CSS/Contact.css";
import "react-phone-input-2/lib/style.css";
import "../CSS/About.css";
import "../CSS/ServiceInfoPage.css";
import MainSection from "../pages/MainSection";
import ScrollToTop from "./ScrollToTop";
import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import ErrorBoundary from "../components/common/ErrorBoundary";
import AnalyticsTracker from "../components/common/AnalyticsTracker";

// Home stays eager (first paint); every other route is split into its own chunk.
const ContactPage = lazy(() => import("../pages/ContactPage"));
const AboutPage = lazy(() => import("../pages/AboutPage"));
const Services = lazy(() => import("../pages/Services"));
const ServiceInfoPage = lazy(() => import("../pages/ServiceInfoPage"));
const Blogs = lazy(() => import("../pages/Blogs"));
const Faq = lazy(() => import("../pages/Faq"));
const NotFound = lazy(() => import("../pages/NotFound"));

// Reserve space while a route chunk loads so the footer does not jump.
const RouteFallback = () => <div className="min-h-[100vh]" aria-hidden="true" />;

const LandingPage = () => {
  const { pathname } = useLocation();

  return (
    <>
      <div>

        {/* ✅ Scroll reset only for internal pages */}
        <ScrollToTop />

        <div className="w-full pt-[32px] h-fit">
          <AnalyticsTracker />
          <ErrorBoundary resetKey={pathname}>
          <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<MainSection />} />
            <Route path="/contactus" element={<ContactPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<Services />} />
            <Route path="/serviceInfo" element={<ServiceInfoPage />} />
            <Route path="/services/:slug" element={<ServiceInfoPage />} />
            <Route path="/faqs" element={<Faq />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
          </ErrorBoundary>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default LandingPage;
