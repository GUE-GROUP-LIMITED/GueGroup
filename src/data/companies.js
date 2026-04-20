// Gue Group Subsidiaries Registry
const companies = [
  {
    name: 'Gue Cyber Limited',
    slug: 'gue-cyber',
    founded: 'Est. 2010',
    category: 'Digital',
    stage: 'Established',
    tagline: 'Artificial Intelligence, Cybersecurity, Cloud and Enterprise IT',
    description: 'Provides advanced digital infrastructure and intelligence services that help organizations secure systems, modernize operations, and build resilient digital capabilities for growth.',
    image: '/img/img%20(3).jpg',
    imageAlt: 'Digital systems team working in a corporate office environment',
    services: [
      'Artificial Intelligence Systems',
      'Cybersecurity Solutions',
      'DevOps and Cloud Engineering',
      'Enterprise IT Consulting',
      'Technical Training and Capacity Development'
    ],
    keyStats: [
      { label: 'Projects Delivered', value: '12+' },
      { label: 'Security Practitioners', value: 'Expert Team' },
      { label: 'Strategic Engagements', value: '30+' }
    ],
    specialization: 'Digital Systems and Cyber Infrastructure',
    logo: '/img/logo.png',
    url: 'https://guecyber.com'
  },
  {
    name: 'Gue Engineering Limited',
    slug: 'gue-engineering',
    founded: 'Est. 2010',
    category: 'Engineering',
    stage: 'Established',
    tagline: 'Engineering, Mobility and Industrial Technical Services',
    description: 'Focuses on engineering and mobility capabilities that improve industrial reliability, modernize transport assets, and support production and technical operations.',
    image: '/img/img%20(1).jpg',
    imageAlt: 'Engineering team assembling and testing technical components',
    services: [
      'Automotive Engineering',
      'Vehicle Refurbishment and Upgrading',
      'Industrial Engineering Services',
      'Equipment and Technical Procurement',
      'Mobility and Transport Solutions'
    ],
    keyStats: [
      { label: 'Projects Delivered', value: '8+' },
      { label: 'Certified Engineers', value: 'Cross-disciplinary' },
      { label: 'Strategic Engagements', value: '20+' }
    ],
    specialization: 'Engineering and Mobility Solutions',
    logo: '/img/logo.png',
    url: 'https://www.gueengineering.com/'
  },
  {
    name: 'Gue Mobility Limited',
    slug: 'gue-mobility',
    founded: '2026',
    category: 'Mobility',
    stage: 'Scaling',
    tagline: 'Fleet, Transport and Smart Mobility Platforms',
    description: 'Delivers mobility systems, fleet optimization, and transport solutions that improve logistics performance, asset utilization, and movement of goods and people.',
    image: '/img/img%20(2).jpg',
    imageAlt: 'Office-based operations team supporting mobility and logistics planning',
    services: [
      'Fleet Management Solutions',
      'Vehicle Refurbishment Programs',
      'Commercial Transport Operations',
      'Smart Mobility Systems',
      'Mobility Infrastructure Advisory'
    ],
    keyStats: [
      { label: 'Operational Focus', value: 'Mobility' },
      { label: 'Growth Stage', value: 'Scaling' },
      { label: 'Coverage', value: 'Regional' }
    ],
    specialization: 'Mobility Systems and Transport Operations',
    logo: '/img/logo.png',
    url: 'https://www.gueindustries.com/'
  },
  {
    name: 'Gue Realty Limited',
    slug: 'gue-realty',
    founded: 'Est. 2025',
    category: 'Real Estate',
    stage: 'Growing',
    tagline: 'Infrastructure, Real Estate and Industrial Development',
    description: 'Provides infrastructure and real estate services that support long-term industrial growth, logistics readiness, and strategic land and asset development across key markets.',
    image: '/img/hero.png',
    imageAlt: 'Gue Group Limited head office representing infrastructure and property oversight',
    services: [
      'Industrial Real Estate Development',
      'Property Investment and Asset Management',
      'Logistics and Commercial Infrastructure',
      'Strategic Land Development for Industry'
    ],
    keyStats: [
      { label: 'Properties Sold', value: '0' },
      { label: 'Value Transacted', value: '—' },
      { label: 'Strategic Engagements', value: '0' },
      { label: 'Countries Served', value: '1' }
    ],
    specialization: 'Infrastructure and Industrial Real Estate',
    logo: '/img/logo.png',
    url: 'https://www.guerealty.com/'
  },
  {
    name: 'Gue Industrial Parks Ltd',
    slug: 'gue-industrial-parks',
    founded: '2026',
    category: 'Infrastructure',
    stage: 'Scaling',
    tagline: 'Industrial Parks, Clusters and Production Infrastructure',
    description: 'Develops industrial parks and production infrastructure that connect manufacturing, warehousing, and distribution capabilities across strategic growth corridors.',
    image: '/img/img%20(5).jpg',
    imageAlt: 'Group leadership and planning environment supporting industrial development',
    services: [
      'Industrial Park Development',
      'Manufacturing Cluster Planning',
      'Logistics and Warehousing Infrastructure',
      'Production and Utility Infrastructure',
      'Industrial Land and Asset Management'
    ],
    keyStats: [
      { label: 'Projects Delivered', value: '3+' },
      { label: 'Operational Focus', value: 'Industrial Infrastructure' },
      { label: 'Growth Stage', value: 'Scaling' }
    ],
    specialization: 'Industrial Infrastructure and Distribution Networks',
    logo: '/img/logo.png',
    url: 'https://www.guegroup.com/'
  },
  {
    name: 'Gue Educational Limited',
    slug: 'gue-educational',
    founded: '2026',
    category: 'Education',
    stage: 'Growing',
    tagline: 'Technical Education and Workforce Development',
    description: 'Builds education and training systems that develop technical talent, accelerate workforce readiness, and support long-term industrial competitiveness.',
    image: '/img/img%20(4).jpg',
    imageAlt: 'Learning and technical training in a collaborative workspace',
    services: [
      'Technical and Vocational Education',
      'Workforce Upskilling Programs',
      'STEM Curriculum Partnerships',
      'Digital Skills Development',
      'Industry Readiness Certification'
    ],
    keyStats: [
      { label: 'Operational Focus', value: 'Education' },
      { label: 'Growth Stage', value: 'Growing' },
      { label: 'Coverage', value: 'Regional' }
    ],
    specialization: 'Education Systems and Capacity Development',
    logo: '/img/logo.png',
    url: 'https://www.guegroup.com/'
  },
  {
    name: 'Gue Smart Farming Ltd',
    slug: 'gue-smart-farming',
    founded: '2026',
    category: 'Agriculture',
    stage: 'Growing',
    tagline: 'Smart Agriculture and Agro-Industrial Value Chains',
    description: 'Advances smart farming through modern cultivation systems, agro-processing enablement, and data-driven agricultural operations for food and industrial supply chains.',
    image: '/img/img%20(1).jpg',
    imageAlt: 'Hands-on innovation and prototyping that supports smart farming development',
    services: [
      'Smart Farming Systems',
      'Agro-Industrial Production Support',
      'Agricultural Data and Monitoring',
      'Irrigation and Farm Infrastructure',
      'Farm-to-Market Distribution Enablement'
    ],
    keyStats: [
      { label: 'Operational Focus', value: 'Smart Agriculture' },
      { label: 'Growth Stage', value: 'Growing' },
      { label: 'Coverage', value: 'Regional' }
    ],
    specialization: 'Smart Agriculture and Agro-Industrial Systems',
    logo: '/img/logo.png',
    url: 'https://www.guegroup.com/'
  }
];

export default companies;
