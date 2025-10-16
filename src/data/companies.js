// Simple data registry for GUE Group companies
const companies = [
  {
    name: 'GUE Cyber Limited',
    slug: 'gue-cyber',
    services: ['Digital Transformation', 'MSME Support', 'Infrastructure & Technology'],
    
    suggestedCAC: 'GUE Cyber Limited — Information Technology and Cybersecurity services; provision of managed security services, penetration testing, incident response, security training and CBT centre security deployments. (Register as an IT/Cybersecurity services company)',
    contact: { name: 'Head, GUE Cyber', email: 'cyber@guegroup.example', phone: '+234 800 000 0001' },
    templateDownload: '/downloads/gue-cyber-application-template.md',
  logo: '/img/logo.png',
  url: 'https://guegroup.example/gue-cyber'
  },
  {
    name: 'GUE Engineering Limited',
    slug: 'gue-engineering',
    services: ['Engineering & Technology', 'Manufacturing', 'MSME Support'],
   
    suggestedCAC: 'GUE Engineering Limited — Engineering, systems integration, automation and professional IT training; provision of design, automation, software development and technical training services. (Register as an Engineering & Technical Services company)',
    contact: { name: 'Head, GUE Engineering', email: 'engineering@guegroup.example', phone: '+234 800 000 0002' },
    templateDownload: '/downloads/gue-engineering-application-template.md',
  logo: '/img/logomain.png',
  url: 'https://guegroup.example/gue-engineering'
  },
  {
    name: 'GUE Realty Limited',
    slug: 'gue-realty',
    services: ['Infrastructure & Project Finance', 'Real Estate Development', 'Leasing & Asset Finance'],
    /* Funding alignment: real estate and infrastructure activity aligns with BOI infrastructure/large enterprise programs (project finance, leasing) */
    
    suggestedCAC: 'GUE Realty Limited — Property development, asset & facilities management and leasing services; undertaking development, sale and management of commercial and residential estate projects. (Register as a Property Development and Management company)',
    contact: { name: 'Head, GUE Realty', email: 'realty@guegroup.example', phone: '+234 800 000 0003' },
    templateDownload: '/downloads/gue-realty-application-template.md',
  logo: '/img/logomain.png',
  url: 'https://guegroup.example/gue-realty'
  },
  {
    name: 'Aliwe & Gyuve-Ado Ltd',
    slug: 'aliwe-gyuve-ado',
    services: ['Agro-Processing', 'Manufacturing','Agricultural Finance', 'Agro-Processing Support', 'Rural & SME Finance', 'Youth & Skills'],
    /* Funding alignment: strong fit for BOA (agro-processing, rural finance) and BOI (agro-processing, manufacturing) */
    
    suggestedCAC: 'Aliwe & Gyuve-Ado Ltd — Agro-processing, food manufacturing and education/training services; provision of agro-value chain processing, technical consultancy, and workforce development. (Consider registering as an Agro-Processing & Training company or split entities for manufacturing and education)',
    contact: { name: 'Head, Aliwe & Gyuve-Ado', email: 'agro@guegroup.example', phone: '+234 800 000 0004' },
    templateDownload: '/downloads/aliwe-gyuve-ado-application-template.md',
  logo: '/img/logomain.png',
  url: 'https://guegroup.example/aliwe-gyuve-ado'
  }
];

export default companies;
