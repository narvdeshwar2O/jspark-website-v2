"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};
const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

export function AboutBelief() {
  return (
    <>
      {/* What We Believe */}
      <section className="relative w-full bg-[#050505] border-t border-zinc-900 py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <motion.div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start" variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}>
            <motion.div variants={fadeUp}>
              <p className="text-[#FF5722] text-[10px] font-bold tracking-[0.3em] uppercase mb-4 flex items-center gap-3 font-mono">
                <span className="w-8 h-px bg-[#FF5722]"></span>
                BELIEF
              </p>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white">What We Believe</h2>
            </motion.div>
            <motion.div variants={fadeUp} className="flex flex-col gap-6">
              <p className="text-zinc-400 text-base leading-relaxed text-justify">
                Intelligence is the new infrastructure. An institution that rents its intelligence from a foreign cloud does not own its decisions. JSPARK AI exists so that the defence establishment, the home department, the disaster authority, and the power utility can run mission-critical AI without a single byte leaving their command.
              </p>
              <p className="text-zinc-400 text-base leading-relaxed text-justify">
                Every system we build is engineered for sovereign, on-premises deployment on your hardware, under your control—with air-gapped mode supported for isolated OpsVision, OpsMind, and OpsUnity AI installations. Your data, your models, your sovereignty, permanently.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* What We Have Built */}
      <section className="relative w-full bg-[#000000] border-t border-zinc-900 py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}>
            <motion.p variants={fadeUp} className="text-[#FF5722] text-[10px] font-bold tracking-[0.3em] uppercase mb-4 flex items-center gap-3 font-mono">
              <span className="w-8 h-px bg-[#FF5722]"></span>
              TRACK RECORD
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-10">What We Have Built</motion.h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <motion.p variants={fadeUp} className="text-zinc-400 text-base leading-relaxed text-justify">
                Founded in Noida, Gautam Buddha Nagar, Uttar Pradesh, and incorporated on December 28, 2024, JSPARK AI went from a first line of code to live inside UP 112 (75 districts, 24 crore+ citizens served) and NCRB NAFIS (36 States &amp; UTs, 1.34 crore+ records). In the same period we built an indigenous AI-enabled hydrology model (OpsUnity Hydra) and earned an April 2026 IMD Technical Assessment Certificate on the August 2025 Dharali flash flood retrospective PoC.
              </motion.p>
              <motion.p variants={fadeUp} className="text-zinc-400 text-base leading-relaxed text-justify">
                Today JSPARK AI products operate in live institutional deployments across India, with GCC and Europe as target expansion markets for sovereign command and utility infrastructure.
              </motion.p>
            </div>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mt-12">
              {["INDIA (LIVE)", "GCC (TARGET)", "EUROPE (TARGET)"].map((loc) =>
              <span key={loc} className="border border-zinc-800 text-zinc-400 font-mono text-[10px] tracking-widest px-4 py-2 uppercase">{loc}</span>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>);

}
