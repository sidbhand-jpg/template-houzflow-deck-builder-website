import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import SiteLayout from "@/components/site/SiteLayout";

// Route-level code splitting — each page is its own JS chunk.
// Visitors only download the code for the page they're actually on.
const Home           = lazy(() => import("./pages/Home"));
const ServicePage    = lazy(() => import("./pages/ServicePage"));
const CityPage       = lazy(() => import("./pages/CityPage"));
const PortfolioPage  = lazy(() => import("./pages/PortfolioPage"));
const AboutPage      = lazy(() => import("./pages/AboutPage"));
const ContactPage    = lazy(() => import("./pages/ContactPage"));
const PrivacyPolicy  = lazy(() => import("./pages/PrivacyPolicyPage"));
const Terms          = lazy(() => import("./pages/TermsPage"));
const NotFound       = lazy(() => import("./pages/NotFound"));

// Minimal inline fallback — no layout shift, no spinner flash on fast connections
const PageShell = () => (
  <div style={{ minHeight: "100svh" }} aria-hidden="true" />
);

const App = () => (
  <BrowserRouter>
    <SiteLayout>
      <Suspense fallback={<PageShell />}>
        <Routes>
          <Route path="/"               element={<Home />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="/our-work"       element={<PortfolioPage />} />
          <Route path="/about"          element={<AboutPage />} />
          <Route path="/contact"        element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms"          element={<Terms />} />
          {/* City/location SEO pages — must come before catch-all */}
          <Route path="/:city"          element={<CityPage />} />
          <Route path="*"              element={<NotFound />} />
        </Routes>
      </Suspense>
    </SiteLayout>
  </BrowserRouter>
);

export default App;
