// Authoritative page metadata mapping for titles, descriptions, canonicals, H1s, and schema.org JSON-LD
export const PAGE_META = {
  '/': {
    title: 'JSPARK AI | Sovereign AI Operating System, Built in India',
    description: 'JSPARK AI builds a sovereign, on-premises AI operating system for homeland security, disaster management, defence and critical infrastructure in India.',
    canonical: 'https://jspark.ai/',
    heading: 'The Sovereign AI Operating System for Operations That Cannot Fail',
    summary: `JSPARK AI is an Indian deep-tech enterprise building sovereign, on-premises AI operating systems for mission-critical operations. Deployed at national scale for Homeland Security, Emergency Response (UP 112 across 75 districts), Disaster Management, Power Utilities, and Defence. Zero external data leakage and deterministic bare-metal execution.`,
    highlights: [
      'OpsUnity AI: The sovereign foundation with a compiled deterministic runtime (zero-token hot path), local LLM exception handling, and no per-token API billing.',
      'OpsVision: Sovereign operational intelligence engine fusing events, assets, and signals into a unified ontology (UP 112 under 6 minutes average dispatch, 24 crore+ citizens served).',
      'OpsMind: Sovereign document intelligence parsing CAD drawings, schematics, and P&IDs with 100% source-cited responses.',
      'OpsUnity Hydra: Indigenous AI-enabled hydrology model mapping 3,000,000+ streams with up to 12 hours advance flood and landslide warnings (April 2026 IMD Technical Assessment Certificate).'
    ],
    schemaType: 'SoftwareApplication'
  },
  '/about': {
    title: 'About JSPARK AI | Sovereign AI Company in Noida, India',
    description: 'JSPARK AI Private Limited is a Noida-based deep-tech company founded by Harish Goswami and Ashutosh Kukreti. ISO/IEC 42001, ISO 27001, ISO 9001, CMMI Level 3, DPIIT, and DGFT IEC.',
    canonical: 'https://jspark.ai/about',
    heading: 'About JSPARK AI: Building India\'s Sovereign AI Infrastructure',
    summary: `JSPARK AI was founded by Harish Goswami (CEO & Co-Founder, computer science engineer and B2B technology entrepreneur with over a decade of experience leading commercial software and enterprise sales operations) and Ashutosh Kukreti (Co-Founder & CTO, 15+ years across big data, telecom networks, and SCADA industrial systems). Headquartered in Noida, Gautam Buddha Nagar, India, JSPARK AI engineers sovereign, on-premises AI stacks.`,
    highlights: [
      'Leadership: Harish Goswami (CEO & Co-Founder), Ashutosh Kukreti (Co-Founder & CTO, 15+ years).',
      'Sovereignty Guarantee: Sovereign, on-premises bare-metal deployments ensuring strict national data residency.',
      'Certifications & IDs: ISO/IEC 42001:2023, ISO 27001:2022, ISO 9001:2015, CMMI Level 3, DPIIT (DIPP194871), DGFT IEC (AAGCJ6835P - trade registration).'
    ],
    schemaType: 'AboutPage'
  },
  '/products': {
    title: 'Products | OpsVision, OpsMind, OpsUnity Hydra | JSPARK AI',
    description: 'Three sovereign AI products on one foundation: OpsVision for operational intelligence, OpsMind for document intelligence and OpsUnity Hydra for hydrology.',
    canonical: 'https://jspark.ai/products',
    heading: 'Sovereign AI Products Built on OpsUnity AI',
    summary: `JSPARK AI provides a modular, sovereign on-premises AI operating system comprising purpose-built platforms: OpsUnity AI, OpsVision, OpsMind, and OpsUnity Hydra.`,
    highlights: [
      'OpsUnity AI: Sovereign foundation powered by a compiled deterministic runtime (zero-token hot path) with local LLM exception handling.',
      'OpsVision: Ontology-driven operational intelligence for command centers and dispatch networks.',
      'OpsMind: Technical blueprint and engineering document reasoning engine.',
      'OpsUnity Hydra: AI-powered hydrology, flash flood, and landslide early warning.'
    ],
    schemaType: 'CollectionPage'
  },
  '/products/opsvision': {
    title: 'OpsVision | Sovereign Operational Intelligence | JSPARK AI',
    description: 'OpsVision fuses every asset, event and signal into one living ontology of your operation. Deployed in UP 112 emergency response and NCRB NAFIS.',
    canonical: 'https://jspark.ai/products/opsvision',
    heading: 'OpsVision: Sovereign Operational Intelligence',
    summary: `OpsVision is an ontology-driven operational intelligence engine deployed at national scale. It serves 24 crore+ citizens across Uttar Pradesh's 75 districts for UP 112, reducing misrouted calls from 23% to 4% with average dispatch response under 6 minutes. At NCRB NAFIS, it analyzes criminal fingerprints and generates multi-state offender dossiers in seconds.`,
    highlights: [
      'National Scale (Live): Powering Uttar Pradesh 112 across 75 districts and 24 crore+ residents.',
      'Crime Intelligence (Live): Ingests 1.34 crore+ records in NCRB NAFIS across 36 states and UTs.',
      'Multi-Domain Fusion: Unifies Dial 112, CAD, IoT sensors, GIS, and camera feeds into a single operational graph.',
      'Sovereign On-Premises: Runs on bare metal inside institutional data centers with zero external calls in air-gapped mode.'
    ],
    schemaType: 'Product'
  },
  '/products/opsmind': {
    title: 'OpsMind | Sovereign Document Intelligence | JSPARK AI',
    description: 'OpsMind reads engineering drawings, schematics and archives at the level of a domain engineer, and lets teams query them in plain language. On-premise.',
    canonical: 'https://jspark.ai/products/opsmind',
    heading: 'OpsMind: Sovereign Document Intelligence',
    summary: `OpsMind is a sovereign, on-premises document and technical drawing reasoning engine (supports air-gapped mode). It digests complex multi-layer CAD files, P&ID schematics, technical manuals, and archival tenders, answering engineering queries with 100% source-cited responses.`,
    highlights: [
      '100% Source-Cited Responses: Every answer cited with exact drawing coordinates and page numbers.',
      'Multi-Modal Blueprints: Reads symbols, tolerances, schematics, and revision diffs.',
      'Benchmarked Performance: Up to 90% faster processing in internal benchmark tests; NCRB Ten-Print correlation.'
    ],
    schemaType: 'Product'
  },
  '/products/opsunity-hydra': {
    title: 'OpsUnity Hydra | AI Flood Forecasting Model | JSPARK AI',
    description: 'Indigenous AI-enabled hydrology model. Hydra forecasts rainfall, floods, flash floods and rainfall-induced landslides at basin level, up to 12 hours ahead.',
    canonical: 'https://jspark.ai/products/opsunity-hydra',
    heading: 'OpsUnity Hydra: Indigenous AI-Enabled Hydrology Model',
    summary: `OpsUnity Hydra is an indigenous AI-enabled hydrology model. Mapping over 3,000,000 streams and rivers nationwide, Hydra forecasts rainfall, flash floods, and landslides down to specific valleys and tehsils with up to 12 hours advance warning (basin-dependent). Integrates live IMD automatic weather stations, Doppler radar, and satellite precipitation on sovereign on-premises infrastructure.`,
    highlights: [
      '3,000,000+ Streams: Complete topographical river basin runoff modeling.',
      'Up to 12 Hours Advance Warning: Basin-dependent lead time for Disaster Management Authorities.',
      'April 2026 IMD Technical Assessment Certificate: Retrospective PoC on August 2025 Dharali flash flood, Uttarkashi.'
    ],
    schemaType: 'Product'
  },
  '/products/opsunity-ai': {
    title: 'OpsUnity AI | The Sovereign AI Foundation | JSPARK AI',
    description: 'OpsUnity AI is the sovereign foundation of JSPARK AI: compiled deterministic runtime with zero-token hot path, local LLM exception handling, and no per-token API billing.',
    canonical: 'https://jspark.ai/products/opsunity-ai',
    heading: 'OpsUnity AI: The Sovereign Foundation',
    summary: `OpsUnity AI is the core bare-metal execution platform powering the JSPARK AI ecosystem. It uses a compiled deterministic runtime (zero-token hot path) with local LLM exception handling, delivering hardware-bounded throughput with no per-token API billing or third-party cloud dependencies.`,
    highlights: [
      'Sovereign On-Premises & Air-Gapped Mode: Zero external API calls in isolated deployments.',
      'Zero-Token Hot Path: Compiled deterministic runtime with local LLM exception handling.',
      'Sub-5ms Latency: Direct bare-metal execution on compiled rule triggers.'
    ],
    schemaType: 'Product'
  },
  '/industries': {
    title: 'Industries | Homeland Security, Defence, Power | JSPARK AI',
    description: 'Sovereign AI for homeland security, defence, power utilities and disaster management. Air-gapped deployments that keep every byte inside your walls.',
    canonical: 'https://jspark.ai/industries',
    heading: 'Sovereign AI for Homeland Security, Defence, Power and Disaster Management',
    summary: `JSPARK AI addresses sectors where downtime, data breaches, or cloud outages result in national security or economic harm. We serve Homeland Security, Disaster Management Authorities, Power Utilities & Transmission, Smart Municipalities, and the Defence & Armed Forces.`,
    highlights: [
      'Homeland Security & Police: Emergency response dispatch, crime intelligence, offender tracing.',
      'Disaster Management: Flood, landslide, and rainfall early warnings for SDMAs and NDMA.',
      'Power & Utilities: Grid fault forecasting, substation monitoring, transmission line load management.',
      'Defence & Tactical: Air-gapped terrain modeling, logistics, and sovereign blueprint reasoning.'
    ],
    schemaType: 'CollectionPage'
  },
  '/case-studies': {
    title: 'Case Studies | UP 112 and NCRB NAFIS | JSPARK AI',
    description: 'How OpsVision cut misrouted emergency calls from 23% to 4% for UP 112 and turns NCRB NAFIS fingerprint matches into offender profiles.',
    canonical: 'https://jspark.ai/case-studies',
    heading: 'Case Studies: Sovereign AI Deployed at National Scale',
    summary: `JSPARK AI is deployed across national security, homeland defense, municipal governance, energy networks, and utility grids. Proven deployments include Uttar Pradesh 112 (average dispatch response under 6 minutes across 75 districts, 24 crore+ citizens served), NCRB NAFIS (1.34 crore+ fingerprint records unified across 36 States & UTs), Karnataka Municipal Data Society (KMDS), and Namchi Smart City.`,
    highlights: [
      'UP 112 (UP Police - Live Client): 24 crore+ citizens served, 75 districts, average dispatch response under 6 minutes, misrouted calls cut from 23% to 4%.',
      'NCRB NAFIS (Live Client): 1.34 crore+ offender records across 36 States & UTs, linked dossier enrichment in seconds.',
      'IMD Technical Assessment Certificate (Apr 2026): Retrospective PoC on August 2025 Dharali flash flood, Uttarkashi.',
      'Reference / Legacy IoT Architectures: KMDS, Namchi Smart City, Barcelona Smart City, Munich Electrification.'
    ],
    schemaType: 'CollectionPage'
  },
  '/contact': {
    title: 'Contact JSPARK AI | Request a Sovereign AI Demonstration',
    description: 'Request a demonstration of JSPARK AI\'s sovereign AI operating system. Email sales@jspark.in or call +91 98715 30999. Noida, Uttar Pradesh, India.',
    canonical: 'https://jspark.ai/contact',
    heading: 'Request a Sovereign Demonstration',
    summary: `Request an on-premise demonstration or technical evaluation of JSPARK AI operating systems. Located in Noida, Uttar Pradesh, India. Contact: sales@jspark.in | +91 98715 30999.`,
    highlights: [
      'Headquarters: Noida, Uttar Pradesh, India.',
      'Inquiries: sales@jspark.in',
      'Telephone: +91 98715 30999',
      'Security Compliance: Compliant with Indian sovereign data residency and defense security standards.'
    ],
    schemaType: 'ContactPage'
  },
  '/apply': {
    title: 'Apply / Careers | Join JSPARK AI Engineering Team',
    description: 'Build the sovereign AI operating system for India\'s critical infrastructure. Career opportunities in distributed systems, computer vision, AI reasoning, and low-latency bare-metal engineering.',
    canonical: 'https://jspark.ai/apply',
    heading: 'Join JSPARK AI · Engineer Sovereign Intelligence',
    summary: `Join the team building India's sovereign AI operating systems. Work on carrier-grade, air-gapped systems deployed at national scale across homeland security, power grids, and disaster prediction.`,
    highlights: [
      'Engineering Roles: Distributed systems, high-performance computing, ontology graphs, sovereign AI models.',
      'Location: Noida, Gautam Buddha Nagar, Uttar Pradesh, India.',
      'Impact: National security and life-saving emergency response infrastructure.'
    ],
    schemaType: 'WebPage'
  },
  '/privacy-policy': {
    title: 'Privacy Policy | JSPARK AI Private Limited',
    description: 'Privacy policy and sovereign data handling practices for JSPARK AI Private Limited (jspark.ai).',
    canonical: 'https://jspark.ai/privacy-policy',
    heading: 'Privacy Policy · JSPARK AI Private Limited',
    summary: 'JSPARK AI engineers sovereign, on-premises AI operating systems with strict data residency and NDA-first inquiry handling.',
    highlights: [
      'Legal Entity: JSPARK AI Private Limited (CIN: U62099UP2024PTC214091).',
      'Compliance: ISO/IEC 42001:2023, ISO 27001:2022, ISO 9001:2015, CMMI Level 3.'
    ],
    schemaType: 'WebPage'
  },
  '/terms': {
    title: 'Terms of Use | JSPARK AI Private Limited',
    description: 'Terms of use for JSPARK AI Private Limited (jspark.ai) and institutional product documentation.',
    canonical: 'https://jspark.ai/terms',
    heading: 'Terms of Use · JSPARK AI Private Limited',
    summary: 'Terms governing use of jspark.ai, proprietary trademarks (OpsUnity AI, OpsVision, OpsMind, OpsUnity Hydra), and NDA-first engagements.',
    highlights: [
      'Jurisdiction: Noida, Gautam Buddha Nagar, Uttar Pradesh 201301, India.',
      'DGFT IEC: AAGCJ6835P (international trade registration).'
    ],
    schemaType: 'WebPage'
  },
  '/trust': {
    title: 'Trust & Compliance | JSPARK AI',
    description: 'Certifications, zero-token deterministic runtime architecture, and sovereign on-premises deployment standards at JSPARK AI.',
    canonical: 'https://jspark.ai/trust',
    heading: 'Trust & Compliance · Sovereign AI Architecture',
    summary: 'Verified certifications (ISO/IEC 42001:2023 UQ-25038, ISO 27001:2022, ISO 9001:2015 via US Certification & Inspection Limited; CMMI Level 3, DPIIT DIPP194871, DGFT IEC AAGCJ6835P) and zero-token compiled deterministic runtime details.',
    highlights: [
      'Sovereign On-Premises Deployment: Air-gapped mode supported for isolated OpsVision, OpsMind, and OpsUnity AI installations.',
      'Zero-Token Hot Path: Compiled deterministic runtime with local LLM exception handling and no per-token API billing.'
    ],
    schemaType: 'WebPage'
  },
  '/newsroom': {
    title: 'Newsroom | Official Announcements | JSPARK AI',
    description: 'Official announcements, verified deployment metrics, and FY 2026-27 commercial outlook for JSPARK AI Private Limited.',
    canonical: 'https://jspark.ai/newsroom',
    heading: 'JSPARK AI Newsroom · Official Announcements',
    summary: 'Official release covering UP 112 (24 crore+ citizens served, under 6 min dispatch), NCRB NAFIS (1.34 crore+ records), OpsUnity Hydra April 2026 IMD Technical Assessment Certificate, and FY 2026-27 outlook (₹30 crore+ confirmed orders).',
    highlights: [
      'FY 2026-27 Projection: Projected to cross ₹30 crore in confirmed orders by end of FY 2026-27.',
      'Contact: +91 98715 30999 | sales@jspark.in'
    ],
    schemaType: 'NewsArticle'
  },
  '/404': {
    title: '404 · Page Not Found | JSPARK AI',
    description: 'The requested coordinate does not exist or access has been restricted by sovereign protocol.',
    canonical: 'https://jspark.ai/404',
    heading: '404 · Page Not Found',
    summary: 'The page you requested could not be located on the JSPARK AI sovereign server.',
    highlights: [
      'Error: 404 Not Found',
      'Location: JSPARK AI Sovereign Gateway'
    ],
    schemaType: 'WebPage'
  }
}

export function getPageMeta(pathname) {
  // Exact match
  if (PAGE_META[pathname]) {
    return PAGE_META[pathname]
  }

  // Trailing slash normalisation
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (PAGE_META[clean]) {
    return PAGE_META[clean]
  }

  // Fallback to 404 for unrecognized routes
  return PAGE_META['/404'] || PAGE_META['/']
}
