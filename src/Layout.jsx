import React, { lazy, Suspense, useEffect } from "react";
import Statecontext from "./state/Statecontext";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Suspenser from "./components/layout/Suspenser";

const AppBody = lazy(() => import("./components/layout/AppBody"));
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Sectors = lazy(() => import("./pages/Sectors"));
const Subsidiaries = lazy(() => import("./pages/Subsidiaries"));
const Sustainability = lazy(() => import("./pages/Sustainability"));
const Insights = lazy(() => import("./pages/Insights"));
const InvestorRelations = lazy(() => import("./pages/InvestorRelations"));
const Careers = lazy(() => import("./pages/Careers"));
const Contact = lazy(() => import("./pages/Contact"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy"));
const Platforms = lazy(() => import("./pages/Platforms"));
const Capabilities = lazy(() => import("./pages/Capabilities"));
const Projects = lazy(() => import("./pages/Projects"));

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const UILayout = () => {
  return (
    <div>
      <ScrollToTop />
      <header></header>
      <Suspense fallback={<Suspenser />}>
        <Routes>
          <Route path="/" element={<AppBody />}>
            <Route index element={<Home />} />
          </Route>
          <Route path="about" element={<About />} />
          <Route path="sectors" element={<Sectors />} />
          <Route path="subsidiaries" element={<Subsidiaries />} />
          <Route path="platforms" element={<Platforms />} />
          <Route path="capabilities" element={<Capabilities />} />
          <Route path="projects" element={<Projects />} />
          <Route path="sustainability" element={<Sustainability />} />
          <Route path="insights" element={<Insights />} />
          <Route path="investor-relations" element={<InvestorRelations />} />
          <Route path="careers" element={<Careers />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms-of-service" element={<TermsOfService />} />
          <Route path="cookie-policy" element={<CookiePolicy />} />
        </Routes>
      </Suspense>
    </div>
  );
};

const Layout = () => (
  <BrowserRouter>
    <Statecontext>
      <UILayout />
    </Statecontext>
  </BrowserRouter>
);

export default Layout;
