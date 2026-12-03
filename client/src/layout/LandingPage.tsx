// pages/LandingPage.jsx

import Footer from "./Footer";
// Global stylesheets are loaded eagerly (same order as before code-splitting): these
// files share class names with the home page, so deferring them changes its layout.
import "../CSS/Body.css";
import "../CSS/Contact.css";
import "react-phone-input-2/lib/style.css";
import "../CSS/About.css";
import "../CSS/ServiceInfoPage.css";
import MainSection from "../features/home/MainSection";
import ScrollToTop from "./ScrollToTop";
import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import ErrorBoundary from "../components/common/ErrorBoundary";
import AnalyticsTracker from "../components/common/AnalyticsTracker";

// Home stays eager (first paint); every other route is split into its own chunk.
const ContactPage = lazy(() => import("../features/contact/ContactPage"));
const AboutPage = lazy(() => import("../features/about/AboutPage"));
const Services = lazy(() => import("../features/services/Services"));
const ServiceInfoPage = lazy(() => import("../features/services/ServiceInfoPage"));
const Blogs = lazy(() => import("../features/blogs/Blogs"));
const Faq = lazy(() => import("../features/faq/Faq"));
const NotFound = lazy(() => import("../features/not-found/NotFound"));

// Reserve space while a route chunk loads so the footer does not jump.
const RouteFallback = () => <div className="min-h-[100vh]" aria-hidden="true" />;

const LandingPage = () => {
  const { pathname } = useLocation();
  // Pages with a phone design of their own handle their top and bottom spacing there.
  const phoneDesign = /^\/($|service|about|contactus|faqs|blogs)/i.test(pathname);

  return (
    <>
      <div className="flex min-h-screen flex-col">

        {/* ✅ Scroll reset only for internal pages */}
        <ScrollToTop />

        <div className={`w-full grow pt-[32px] ${phoneDesign ? "max-md:pt-0" : ""}`}>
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

        <Footer className={phoneDesign ? "max-md:mt-0!" : ""} />
      </div>
    </>
  );
};

export default LandingPage;
