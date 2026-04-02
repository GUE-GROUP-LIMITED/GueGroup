import React from "react";
import Statecontext from "./state/Statecontext";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppBody from "./components/layout/AppBody";
import Home from "./pages/Home";
import About from "./pages/About";
import Sectors from "./pages/Sectors";
import Subsidiaries from "./pages/Subsidiaries";
import Sustainability from "./pages/Sustainability";
import InvestorRelations from "./pages/InvestorRelations";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import CookiePolicy from "./pages/CookiePolicy";



const UILayout = () => {
  return (
    <div>
      <header></header>
      <Routes>
        <Route path="/" element={<AppBody />}>
          <Route index element={<Home />} />
        </Route>
        <Route path="about" element={<About />} />
        <Route path="sectors" element={<Sectors />} />
        <Route path="businesses" element={<Sectors />} />
        <Route path="subsidiaries" element={<Sectors />} />
        <Route path="platforms" element={<Subsidiaries />} />
        <Route path="capabilities" element={<Subsidiaries />} />
        <Route path="projects" element={<Subsidiaries />} />
        <Route path="sustainability" element={<Sustainability />} />
        <Route path="insights" element={<Sustainability />} />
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
