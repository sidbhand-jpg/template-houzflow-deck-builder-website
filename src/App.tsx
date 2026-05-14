import { BrowserRouter, Route, Routes } from "react-router-dom";
import SiteLayout from "@/components/site/SiteLayout";
import Home from "./pages/Home";
import ServicePage from "./pages/ServicePage";
import CityPage from "./pages/CityPage";
import PortfolioPage from "./pages/PortfolioPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsPage from "./pages/TermsPage";
import NotFound from "./pages/NotFound";

const App = () => (
  <BrowserRouter>
    <SiteLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/our-work" element={<PortfolioPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        {/* City/location SEO pages — must come before catch-all */}
        <Route path="/:city" element={<CityPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </SiteLayout>
  </BrowserRouter>
);

export default App;
