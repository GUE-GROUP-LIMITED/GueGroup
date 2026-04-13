// GUE Group Subsidiaries Registry
const companies = [
  {
    name: 'GUE Cyber Limited',
    slug: 'gue-cyber',
    founded: 'Est. 2010',
    category: 'Digital',
    stage: 'Established',
    tagline: 'Artificial Intelligence, Cybersecurity, Cloud and Enterprise IT',
    description: 'Provides advanced digital infrastructure and intelligence services that help organizations secure systems, modernize operations, and build resilient digital capabilities for growth.',
    image: 'https://images.pexels.com/photos/3862630/pexels-photo-3862630.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageAlt: 'Digital infrastructure and cybersecurity operations center with servers and monitoring',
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
    name: 'GUE Engineering Limited',
    slug: 'gue-engineering',
    founded: 'Est. 2010',
    category: 'Engineering',
    stage: 'Established',
    tagline: 'Engineering, Mobility and Industrial Technical Services',
    description: 'Focuses on engineering and mobility capabilities that improve industrial reliability, modernize transport assets, and support production and technical operations.',
    image: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageAlt: 'Professional engineers working on automotive and mobility solutions at manufacturing facility',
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
    name: 'GUE Mobility Limited',
    slug: 'gue-mobility',
    founded: 'Est. 2026',
    category: 'Mobility',
    stage: 'Scaling',
    tagline: 'Fleet, Transport and Smart Mobility Platforms',
    description: 'Delivers mobility systems, fleet optimization, and transport solutions that improve logistics performance, asset utilization, and movement of goods and people.',
    image: 'https://images.pexels.com/photos/2226458/pexels-photo-2226458.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageAlt: 'Modern fleet and transport corridor supporting mobility and logistics operations',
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
    name: 'GUE Realty Limited',
    slug: 'gue-realty',
    founded: 'Est. 2025',
    category: 'Real Estate',
    stage: 'Growing',
    tagline: 'Infrastructure, Real Estate and Industrial Development',
    description: 'Provides infrastructure and real estate services that support long-term industrial growth, logistics readiness, and strategic land and asset development across key markets.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80',
    imageAlt: 'Modern industrial park and real estate development with infrastructure and logistics facilities',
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
    name: 'GUE Industrial Parks Ltd',
    slug: 'gue-industrial-parks',
    founded: 'Est. 2026',
    category: 'Infrastructure',
    stage: 'Scaling',
    tagline: 'Industrial Parks, Clusters and Production Infrastructure',
    description: 'Develops industrial parks and production infrastructure that connect manufacturing, warehousing, and distribution capabilities across strategic growth corridors.',
    image: 'https://images.pexels.com/photos/3957987/pexels-photo-3957987.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageAlt: 'Industrial park infrastructure with logistics, warehousing, and production facilities',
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
    name: 'GUE Educational Limited',
    slug: 'gue-educational',
    founded: 'Est. 2026',
    category: 'Education',
    stage: 'Growing',
    tagline: 'Technical Education and Workforce Development',
    description: 'Builds education and training systems that develop technical talent, accelerate workforce readiness, and support long-term industrial competitiveness.',
    image: 'https://images.pexels.com/photos/5427659/pexels-photo-5427659.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageAlt: 'Students and technical educators in a modern learning and training environment',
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
    name: 'GUE Smart Farming Ltd',
    slug: 'gue-smart-farming',
    founded: 'Est. 2026',
    category: 'Agriculture',
    stage: 'Growing',
    tagline: 'Smart Agriculture and Agro-Industrial Value Chains',
    description: 'Advances smart farming through modern cultivation systems, agro-processing enablement, and data-driven agricultural operations for food and industrial supply chains.',
    image: 'https://images.pexels.com/photos/2286895/pexels-photo-2286895.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageAlt: 'Smart agriculture operations with modern farming systems and food production',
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
