export const siteUrl = "https://www.guegroup.com";
import companies from "../src/data/companies.js";

export const routes = [
  {
    path: "/",
    title: "Gue Group Limited | Integrated Multi-Sector Holding Company",
    description:
      "Gue Group Limited is a multi-sector holding company with structured subsidiaries across technology, mobility, engineering, real estate, manufacturing, education, and smart agriculture.",
    schema: null,
  },
  {
    path: "/about",
    title: "About Gue Group Limited | Governance, Leadership and History",
    description:
      "Learn about Gue Group Limited, its leadership structure, corporate history, and mission as a multi-sector holding company operating across Nigeria.",
    schema: {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "About Gue Group Limited",
      inLanguage: "en-NG",
    },
  },
  {
    path: "/businesses",
    title: "Our Businesses | Gue Group Limited",
    description: "Explore Gue Group's eight operating companies across technology, engineering, real estate, agriculture, manufacturing, education, mobility, and financial inclusion.",
    schema: null,
  },
  ...companies.map((company) => ({
    path: `/businesses/${company.slug}`,
    title: `${company.name} | Gue Group Limited`,
    description: company.description,
    schema: null,
  })),
  {
    path: "/sectors",
    title: "Sectors | Gue Group Limited",
    description:
      "Explore Gue Group's eight sectors: technology, engineering, real estate, mobility, manufacturing, education, smart agriculture, and financial inclusion.",
    schema: null,
  },
  {
    path: "/projects",
    title: "Projects | Gue Group Limited",
    description:
      "Browse key projects delivered across Gue Group subsidiaries in multiple sectors and markets.",
    schema: null,
  },
  {
    path: "/sustainability",
    title: "Sustainability | Gue Group Limited",
    description:
      "Read Gue Group's sustainability priorities and ESG direction for responsible growth across all subsidiaries.",
    schema: null,
  },
  {
    path: "/investor-relations",
    title: "Investor Relations | Gue Group Limited",
    description:
      "Explore Gue Group's holding structure, strategic direction, and investor-focused information.",
    schema: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Investor Relations | Gue Group Limited",
      inLanguage: "en-NG",
    },
  },
  {
    path: "/careers",
    title: "Careers | Gue Group Limited",
    description: "Find career opportunities across Gue Group and its operating subsidiaries.",
    schema: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Careers | Gue Group Limited",
      inLanguage: "en-NG",
    },
  },
  {
    path: "/contact",
    title: "Contact Gue Group Limited",
    description: "Contact Gue Group for partnership, investment, media, and group-level inquiries.",
    schema: {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: "Contact Gue Group Limited",
      inLanguage: "en-NG",
    },
  },
  {
    path: "/privacy-policy",
    title: "Privacy Policy | Gue Group Limited",
    description: "Read the Gue Group privacy policy and data protection commitments.",
    schema: null,
  },
  {
    path: "/terms-of-service",
    title: "Terms of Service | Gue Group Limited",
    description: "Review the terms of service for using Gue Group websites and services.",
    schema: null,
  },
  {
    path: "/cookie-policy",
    title: "Cookie Policy | Gue Group Limited",
    description: "Understand how Gue Group uses cookies and related technologies on its websites.",
    schema: null,
  },
];
