import { Link } from 'react-router-dom';

export default function PrivacyPolicy() {
  return (
    <div className="bg-[#050505] text-zinc-300 min-h-screen pt-36 pb-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <p className="text-[#FF5722] font-mono text-[10px] tracking-[0.3em] uppercase mb-4">LEGAL · PRIVACY</p>
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-4">Privacy Policy</h1>
        <p className="text-zinc-500 font-mono text-xs mb-12">
          JSPARK AI Private Limited · CIN: U62099UP2024PTC214091 · Effective December 2026
        </p>

        <div className="space-y-8 text-sm leading-relaxed text-zinc-400">
          <section>
            <h2 className="text-white font-bold text-lg mb-2">1. Sovereign Data Commitment</h2>
            <p>
              JSPARK AI Private Limited (&ldquo;JSPARK AI&rdquo;) engineers sovereign, on-premises AI operating systems. Institutional deployments run inside client infrastructure, with air-gapped mode supported for isolated OpsVision, OpsMind, and OpsUnity AI installations.
            </p>
          </section>

          <section>
            <h2 className="text-white font-bold text-lg mb-2">2. Information Collected via jspark.ai</h2>
            <p>
              When you submit a demonstration or inquiry form on <code>https://jspark.ai</code>, we process the contact details you provide (name, organisation, official email, phone number, and operational domain) solely to respond to your request under an NDA-first protocol.
            </p>
          </section>

          <section>
            <h2 className="text-white font-bold text-lg mb-2">3. Data Residency &amp; Security</h2>
            <p>
              Our engineering and information security practices align with ISO/IEC 42001:2023, ISO 27001:2022, ISO 9001:2015, and CMMI Level 3 standards. We do not sell, rent, or transfer inquiry data to third-party advertising networks.
            </p>
          </section>

          <section>
            <h2 className="text-white font-bold text-lg mb-2">4. Contact</h2>
            <p>
              Registered Office: A-1, F-102A, Sector-59, Noida, Gautam Buddha Nagar, Uttar Pradesh 201301, India.
              <br />
              Email: <a href="mailto:sales@jspark.in" className="text-[#FF5722] hover:underline">sales@jspark.in</a> · Phone: <a href="tel:+919871530999" className="text-[#FF5722] hover:underline">+91 98715 30999</a>
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-900">
          <Link to="/trust" className="text-xs font-mono text-[#FF5722] uppercase tracking-widest hover:underline">
            View Trust &amp; Compliance Center →
          </Link>
        </div>
      </div>
    </div>
  );
}
