import { Link } from 'react-router-dom';

const verifications = [
  { label: 'Legal Entity', value: 'JSPARK AI Private Limited · CIN: U62099UP2024PTC214091 (Incorporated December 28, 2024)' },
  { label: 'Registered Office', value: 'A-1, F-102A, Sector-59, Noida, Gautam Buddha Nagar, Uttar Pradesh 201301, India' },
  { label: 'ISO/IEC 42001:2023', value: 'AI Management System · Certificate UQ-25038 · US Certification & Inspection Limited (25 Dec 2025 – 23 Dec 2028)' },
  { label: 'ISO 27001:2022', value: 'Information Security Management System · US Certification & Inspection Limited (14 Nov 2025 – 13 Nov 2028)' },
  { label: 'ISO 9001:2015', value: 'Quality Management System · US Certification & Inspection Limited (14 Nov 2025 – 13 Nov 2028)' },
  { label: 'CMMI Level 3', value: 'Appraised Process Maturity across engineering and delivery' },
  { label: 'DPIIT & MSME', value: 'DPIIT (DIPP194871) · MSME Udyam (UDYAM-UP-28-0156697)' },
  { label: 'DGFT IEC', value: 'AAGCJ6835P (Trade registration for international trade; not a security clearance)' },
];

export default function Trust() {
  return (
    <div className="bg-[#050505] text-zinc-300 min-h-screen pt-36 pb-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <p className="text-[#FF5722] font-mono text-[10px] tracking-[0.3em] uppercase mb-4">TRUST &amp; COMPLIANCE</p>
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-6">
          Sovereign Architecture &amp; Compliance
        </h1>
        <p className="text-zinc-400 text-base leading-relaxed max-w-3xl mb-12">
          JSPARK AI systems are engineered for sovereign, on-premises deployment on institutional hardware. Air-gapped mode is supported for isolated OpsVision, OpsMind, and OpsUnity AI installations, while OpsUnity Hydra ingests live IMD and satellite feeds through separated agency gateways.
        </p>

        <div className="border border-zinc-800 bg-[#0A0A0A] rounded-2xl p-6 md:p-8 mb-12">
          <h2 className="text-white font-bold text-xl mb-3">Zero-Token Deterministic Runtime</h2>
          <p className="text-zinc-400 text-sm leading-relaxed">
            OpsUnity AI executes routine operational workflows on a compiled deterministic runtime (zero-token hot path) with sub-5ms compiled rule triggers, invoking local sovereign LLMs only for unstructured exception handling—delivering hardware-bounded throughput with no per-token API billing.
          </p>
        </div>

        <div className="divide-y divide-zinc-900 border-t border-b border-zinc-900 mb-12">
          {verifications.map((item) => (
            <div key={item.label} className="py-4 grid grid-cols-1 md:grid-cols-3 gap-2">
              <span className="font-mono text-xs text-white font-bold uppercase tracking-wider">{item.label}</span>
              <span className="md:col-span-2 text-sm text-zinc-400">{item.value}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-6 font-mono text-xs uppercase tracking-widest">
          <Link to="/newsroom" className="text-[#FF5722] hover:underline">Newsroom &amp; Releases →</Link>
          <Link to="/contact" className="text-zinc-300 hover:text-white">Request NDA-First Demo →</Link>
        </div>
      </div>
    </div>
  );
}
