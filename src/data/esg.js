const esg = {
  lastUpdated: '12 November 2025',
  hero: {
    title: 'Gue Group — Committed to Responsible, Climate‑Smart Growth',
    subtitle:
      "We are a newly formed Group supporting specialist subsidiaries with proven operating history. We prioritise practical, measurable ESG action and transparent reporting.",
    bullets: [
      'Publish a Group-level ESG baseline within 90 days',
      'Run three 90-day pilots across subsidiaries',
      'Quarterly public updates and downloadable summaries'
    ]
  },
  kpis: [
    { id: 'pilots', label: 'Pilots (Active / Planned)', value: '0 / 3', note: 'Starting Q4 2025' },
    { id: 'projects', label: 'Combined subsidiary projects', value: '20+', note: 'Derived from subsidiary records' },
    { id: 'trained', label: 'Employees trained', value: '30', note: 'Subsidiary totals' },
    { id: 'suppliers', label: 'Suppliers screened', value: '—', note: 'Under development' }
  ],
  pilots: [
    {
      id: 'cyber-pilot',
      title: 'Gue Cyber — Secure & Green Hosting',
      status: 'Planned',
      summary: 'Audit hosting and implement energy-efficient configuration for one environment; deliver security checklist for 2 partner entities.',
      timeline: '60-90 days',
      budget: 'USD 3,000 - 5,000'
    },
    {
      id: 'eng-pilot',
      title: 'Gue Engineering — Energy Efficiency Retrofit',
      status: 'Planned',
      summary: 'LED retrofit and simple controls for a small site; measure energy savings and ROI.',
      timeline: '60-90 days',
      budget: 'USD 5,000 - 20,000'
    },
    {
      id: 'realty-pilot',
      title: 'Gue Realty — Green Site Feasibility',
      status: 'Planned',
      summary: 'Feasibility study for sustainable site design and community benefits.',
      timeline: '60-90 days',
      budget: 'USD 5,000 - 15,000'
    }
  ],
  downloads: [
  { id: 'baseline', label: 'Group ESG baseline (draft)', href: '/downloads/esg-baseline-draft.html', date: 'Nov 2025' }
  ],
  contact: { name: 'ESG Lead (TBD)', email: 'esg@guegroup.com' }
};

export default esg;
