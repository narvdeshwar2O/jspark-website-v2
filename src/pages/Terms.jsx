import { Link } from 'react-router-dom';

export default function Terms() {
  return (
    <div className="bg-[#050505] text-zinc-300 min-h-screen pt-36 pb-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <p className="text-[#FF5722] font-mono text-[10px] tracking-[0.3em] uppercase mb-4">LEGAL · TERMS</p>
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-4">Terms of Use</h1>
        <p className="text-zinc-500 font-mono text-xs mb-12">
          JSPARK AI Private Limited · CIN: U62099UP2024PTC214091 · Incorporated December 28, 2024
        </p>

        <div className="space-y-8 text-sm leading-relaxed text-zinc-400">
          <section>
            <h2 className="text-white font-bold text-lg mb-2">1. Scope</h2>
            <p>
              This website (<code>https://jspark.ai</code>) provides informational documentation regarding JSPARK AI Private Limited&apos;s sovereign software platforms: OpsUnity AI, OpsVision, OpsMind, and OpsUnity Hydra.
            </p>
          </section>

          <section>
            <h2 className="text-white font-bold text-lg mb-2">2. Trademarks &amp; Intellectual Property</h2>
            <p>
              JSPARK AI, OpsUnity AI, OpsVision, OpsMind, and OpsUnity Hydra are proprietary trademarks and software products of JSPARK AI Private Limited. All technical architectures, documentation, and visual assets remain the intellectual property of JSPARK AI Private Limited.
            </p>
          </section>

          <section>
            <h2 className="text-white font-bold text-lg mb-2">3. Institutional Engagements</h2>
            <p>
              All pilot demonstrations, sandbox evaluations, and production deployments are governed by mutually executed Non-Disclosure Agreements (NDAs) and Master Service Agreements (MSAs). DGFT IEC (AAGCJ6835P) is held for international trade registration.
            </p>
          </section>

          <section>
            <h2 className="text-white font-bold text-lg mb-2">4. Jurisdiction &amp; Contact</h2>
            <p>
              These terms are governed by the laws of India, with registered office at A-1, F-102A, Sector-59, Noida, Gautam Buddha Nagar, Uttar Pradesh 201301, India. Inquiries: <a href="mailto:sales@jspark.in" className="text-[#FF5722] hover:underline">sales@jspark.in</a>.
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-900">
          <Link to="/privacy-policy" className="text-xs font-mono text-[#FF5722] uppercase tracking-widest hover:underline">
            View Privacy Policy →
          </Link>
        </div>
      </div>
    </div>
  );
}
