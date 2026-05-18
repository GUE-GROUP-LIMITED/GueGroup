import React from "react";
import Statecontext from "./state/Statecontext";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import AppBody from "./components/layout/AppBody";
import Home from "./pages/Home";
import About from "./pages/About";
import Sectors from "./pages/Sectors";
import Subsidiaries from "./pages/Subsidiaries";
import Sustainability from "./pages/Sustainability";
import Insights from "./pages/Insights";
import InvestorRelations from "./pages/InvestorRelations";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import CookiePolicy from "./pages/CookiePolicy";
import Platforms from "./pages/Platforms";
import Capabilities from "./pages/Capabilities";
import Projects from "./pages/Projects";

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
