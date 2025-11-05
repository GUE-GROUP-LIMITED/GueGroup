// Simple data registry for GUE Group companies
const companies = [
  {
    name: 'GUE Cyber Limited',
    slug: 'gue-cyber',
    services: ['Digital Transformation', 'MSME Support', 'Infrastructure & Technology'],

    suggestedCAC: 'GUE Cyber Limited — Information Technology and Cybersecurity services; provision of managed security services, penetration testing, incident response, security training and CBT centre security deployments. (Register as an IT/Cybersecurity services company)',
    contact: { name: 'Head, GUE Cyber', email: 'cyber@guecyber.com', phone: '+234 800 000 0001' },
    templateDownload: '/downloads/gue-cyber-application-template.md',
    logo: '/img/logo.png',
    url: 'https://guecyber.com'
  },
  {
    name: 'GUE Engineering Limited',
    slug: 'gue-engineering',
    services: ['Engineering & Technology', 'Manufacturing', 'MSME Support'],

    suggestedCAC: 'GUE Engineering Limited — Engineering, systems integration, automation and professional IT training; provision of design, automation, software development and technical training services. (Register as an Engineering & Technical Services company)',
    contact: { name: 'Head, GUE Engineering', email: 'engineering@eng.gueplc.com', phone: '+234 800 000 0002' },
    templateDownload: '/downloads/gue-engineering-application-template.md',
    logo: '/img/logomain.png',
    url: 'https://eng.gueplc.com'
  },
  {
    name: 'GUE Realty Limited',
    slug: 'gue-realty',
    services: ['Infrastructure & Project Finance', 'Real Estate Development', 'Leasing & Asset Finance'],
    /* Funding alignment: real estate and infrastructure activity aligns with BOI infrastructure/large enterprise programs (project finance, leasing) */

    suggestedCAC: 'GUE Realty Limited — Property development, asset & facilities management and leasing services; undertaking development, sale and management of commercial and residential estate projects. (Register as a Property Development and Management company)',
    contact: { name: 'Head, GUE Realty', email: 'realty@realty.gueplc.com', phone: '+234 800 000 0003' },
    templateDownload: '/downloads/gue-realty-application-template.md',
    logo: '/img/logomain.png',
    url: 'https://realty.gueplc.com'
  }
];

export default companies;
