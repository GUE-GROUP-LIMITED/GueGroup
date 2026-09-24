import React, { lazy, Suspense, useEffect } from "react";
import Statecontext from "./state/Statecontext";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Suspenser from "./components/layout/Suspenser";

const AppBody = lazy(() => import("./components/layout/AppBody"));
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Sectors = lazy(() => import("./pages/Sectors"));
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

const SITE_URL = "https://www.guegroup.com";
const DEFAULT_TITLE = "Gue Group Limited | Integrated Multi-Sector Holding Company";
const DEFAULT_DESCRIPTION = "Gue Group Limited is a multi-sector holding company with structured subsidiaries across technology, mobility, engineering, real estate, manufacturing, education, and smart agriculture.";

const SEO_BY_PATH = {
  "/": {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  "/about": {
    title: "About Gue Group Limited | Governance, Leadership and History",
    description: "Learn about Gue Group Limited, its leadership structure, corporate history, and mission as a multi-sector holding company operating across Nigeria and Belgium.",
  },
  "/sectors": {
    title: "Sectors | Gue Group Limited",
    description: "Explore the strategic sectors where Gue Group operates, including technology, financial inclusion, engineering, real estate, agriculture, manufacturing, education, and mobility.",
  },
  "/platforms": {
    title: "Platforms | Gue Group Limited",
    description: "Review the digital and operational platforms that support Gue Group's subsidiaries and group-wide execution.",
  },
  "/capabilities": {
    title: "Capabilities | Gue Group Limited",
    description: "See Gue Group's capabilities across software, cybersecurity, engineering, real estate, agriculture, manufacturing, education, and mobility services.",
  },
  "/projects": {
    title: "Projects | Gue Group Limited",
    description: "Browse key projects delivered across Gue Group subsidiaries in multiple sectors and markets.",
  },
  "/sustainability": {
    title: "Sustainability | Gue Group Limited",
    description: "Read Gue Group's sustainability priorities and ESG direction for responsible growth across all subsidiaries.",
  },
  "/insights": {
    title: "Insights | Gue Group Limited",
    description: "Access insights, updates, and strategic perspectives from Gue Group and its subsidiaries.",
  },
  "/investor-relations": {
    title: "Investor Relations | Gue Group Limited",
    description: "Explore Gue Group's holding structure, strategic direction, and investor-focused information.",
  },
  "/careers": {
    title: "Careers | Gue Group Limited",
    description: "Find career opportunities across Gue Group and its operating subsidiaries.",
  },
  "/contact": {
    title: "Contact Gue Group Limited",
    description: "Contact Gue Group for partnership, investment, media, and group-level inquiries.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Gue Group Limited",
    description: "Read the Gue Group privacy policy and data protection commitments.",
  },
  "/terms-of-service": {
    title: "Terms of Service | Gue Group Limited",
    description: "Review the terms of service for using Gue Group websites and services.",
  },
  "/cookie-policy": {
    title: "Cookie Policy | Gue Group Limited",
    description: "Understand how Gue Group uses cookies and related technologies on its websites.",
  },
};

const JSON_LD_BY_PATH = {
  "/about": {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Gue Group Limited",
    description: SEO_BY_PATH["/about"].description,
    url: `${SITE_URL}/about`,
    inLanguage: "en-NG",
  },
  "/investor-relations": {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Investor Relations | Gue Group Limited",
    description: SEO_BY_PATH["/investor-relations"].description,
    url: `${SITE_URL}/investor-relations`,
    inLanguage: "en-NG",
  },
  "/careers": {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Careers | Gue Group Limited",
    description: SEO_BY_PATH["/careers"].description,
    url: `${SITE_URL}/careers`,
    inLanguage: "en-NG",
  },
  "/contact": {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Gue Group Limited",
    description: SEO_BY_PATH["/contact"].description,
    url: `${SITE_URL}/contact`,
    inLanguage: "en-NG",
  },
};

const RouteSeo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = SEO_BY_PATH[pathname] || {
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
    };

    const pageUrl = `${SITE_URL}${pathname}`;

    document.title = seo.title;

    const setMeta = (selector, attr, value) => {
      const tag = document.querySelector(selector);
      if (tag) tag.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', "content", seo.description);
    setMeta('meta[property="og:title"]', "content", seo.title);
    setMeta('meta[property="og:description"]', "content", seo.description);
    setMeta('meta[property="og:url"]', "content", pageUrl);
    setMeta('meta[name="twitter:title"]', "content", seo.title);
    setMeta('meta[name="twitter:description"]', "content", seo.description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", pageUrl);

    const schemaId = "route-jsonld";
    let schemaTag = document.getElementById(schemaId);

    if (!schemaTag) {
      schemaTag = document.createElement("script");
      schemaTag.setAttribute("type", "application/ld+json");
      schemaTag.setAttribute("id", schemaId);
      document.head.appendChild(schemaTag);
    }

    const schema = JSON_LD_BY_PATH[pathname];
    schemaTag.textContent = schema ? JSON.stringify(schema) : "";
  }, [pathname]);

  return null;
};

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Let routed content render, then scroll to the anchor with sticky-nav offset.
      requestAnimationFrame(() => {
        const id = hash.replace('#', '');
        const el = document.getElementById(id);
        if (!el) return;

        const totalNav = getComputedStyle(document.documentElement)
          .getPropertyValue('--total-nav')
          .trim();
        const navOffset = Number.parseFloat(totalNav) || 0;
        const top = el.getBoundingClientRect().top + window.scrollY - navOffset - 16;

        window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
      });
      return;
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

const UILayout = () => {
  return (
    <div>
      <RouteSeo />
      <ScrollToTop />
      <header></header>
      <Suspense fallback={<Suspenser />}>
        <Routes>
          <Route path="/" element={<AppBody />}>
            <Route index element={<Home />} />
          </Route>
          <Route
            path="subsidiaries"
            element={<Navigate to={{ pathname: '/', hash: '#subsidiaries' }} replace />}
          />
          <Route path="about" element={<About />} />
          <Route path="sectors" element={<Sectors />} />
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
