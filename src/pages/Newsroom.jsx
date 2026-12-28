import { Link } from 'react-router-dom';

const newsSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://jspark.ai/#organization',
      name: 'JSPARK AI',
      legalName: 'JSPARK AI Private Limited',
      url: 'https://jspark.ai/',
      telephone: '+91 98715 30999',
      email: 'sales@jspark.in',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'A-1, F-102A, Sector-59',
        addressLocality: 'Noida, Gautam Buddha Nagar',
        addressRegion: 'Uttar Pradesh',
        postalCode: '201301',
        addressCountry: 'IN',
      },
    },
    {
      '@type': 'NewsArticle',
      headline: 'JSPARK AI Standardizes Sovereign AI Operating System Metrics & FY 2026-27 Outlook',
      datePublished: '2026-12-27',
      dateModified: '2026-12-28',
      author: { '@id': 'https://jspark.ai/#organization' },
      publisher: { '@id': 'https://jspark.ai/#organization' },
      mainEntityOfPage: 'https://jspark.ai/newsroom',
    },
  ],
};

export default function Newsroom() {
  return (
    <div className="bg-[#050505] text-zinc-300 min-h-screen pt-36 pb-24 px-6 md:px-12 lg:px-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(newsSchema) }}
      />
      <div className="max-w-4xl mx-auto">
        <p className="text-[#FF5722] font-mono text-[10px] tracking-[0.3em] uppercase mb-4">NEWSROOM · OFFICIAL RELEASES</p>
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-6">
          JSPARK AI Newsroom
        </h1>
        <p className="text-zinc-500 font-mono text-xs mb-12">
          Published December 27, 2026 · JSPARK AI Private Limited · Noida, India
        </p>

        <article className="border border-zinc-800 bg-[#0A0A0A] rounded-2xl p-6 md:p-10 space-y-6">
          <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white">
            National-Scale Deployments &amp; FY 2026-27 Commercial Outlook
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed">
            JSPARK AI Private Limited (CIN: U62099UP2024PTC214091) engineers sovereign, on-premises AI operating systems for mission-critical public and enterprise infrastructure. The company is projected to cross ₹30 crore in confirmed orders by the end of FY 2026-27.
          </p>

          <ul className="space-y-3 text-sm text-zinc-300 list-disc pl-5">
            <li>
              <strong>Uttar Pradesh 112 (OpsVision):</strong> 24 crore+ citizens served across 75 districts; misrouted emergency calls cut from 23% to 4%, with average dispatch response under 6 minutes.
            </li>
            <li>
              <strong>NCRB NAFIS (OpsVision):</strong> 1.34 crore+ offender records across 36 States &amp; UTs with linked dossier enrichment in seconds.
            </li>
            <li>
              <strong>OpsUnity Hydra:</strong> Indigenous AI-enabled hydrology model mapping 3M+ streams with up to 12 hours advance warning (basin-dependent); awarded the April 2026 IMD Technical Assessment Certificate (retrospective PoC on the August 2025 Dharali flash flood, Uttarkashi).
            </li>
            <li>
              <strong>OpsUnity AI &amp; OpsMind:</strong> Compiled deterministic runtime (zero-token hot path) with local LLM exception handling, hardware-bounded throughput, and 100% source-cited document intelligence.
            </li>
          </ul>

          <div className="pt-6 border-t border-zinc-800 text-xs font-mono text-zinc-400">
            Media &amp; Procurement Inquiries: <a href="mailto:sales@jspark.in" className="text-[#FF5722] hover:underline">sales@jspark.in</a> · <a href="tel:+919871530999" className="text-[#FF5722] hover:underline">+91 98715 30999</a>
          </div>
        </article>

        <div className="mt-10">
          <Link to="/trust" className="text-xs font-mono text-[#FF5722] uppercase tracking-widest hover:underline">
            View Trust &amp; Compliance Center →
          </Link>
        </div>
      </div>
    </div>
  );
}
