"use client";

import { motion } from "framer-motion";

const supportingProducts = [
  {
    id: "hydra",
    name: "OpsUnity Hydra",
    tag: "Sovereign Hydrology Intelligence",
    description: "Indigenous AI-enabled hydrology model forecasting rainfall, floods, flash floods, and rainfall-induced landslides at basin level with up to 12 hours advance warning (basin-dependent). Mapped over 3 million rivers and streams.",
    buttonText: "Explore Hydra"
  },
  {
    id: "opsvision",
    name: "OpsVision",
    tag: "Sovereign Operational Intelligence",
    description: "OpsVision is a domain-agnostic, ontology-driven operational intelligence engine. It fuses every asset, event and signal into one living model of your operation, runs entirely within your walls, and answers in seconds.",
    buttonText: "Explore OpsVision"
  },
  {
    id: "opsmind",
    name: "OpsMind",
    tag: "Sovereign Document Intelligence",
    description: "Reads engineering drawings, schematics, and archives at the level of a domain engineer. Queried like a conversation. Every answer traced to its source.",
    buttonText: "Explore OpsMind"
  }
];

export function PlatformSection() {

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };
  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="relative w-full bg-[#000000] py-32 border-t border-zinc-900 overflow-hidden">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.02] pointer-events-none"></div>

      <div className="max-w-[1500px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="mb-3">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white mb-6 uppercase leading-[1.1]">
            One Platform. {" "}
            <span className="text-[#FF5722]">Every Mission.</span>
          </h2>
        </div>

        <motion.div
          className="flex flex-col gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}>

          {/* Foundation Product: OpsUnity AI */}
          <motion.div
            variants={item}
            className="relative p-10 md:p-16 border border-[#FF5722]/30 bg-gradient-to-br from-[#FF5722]/10 to-transparent overflow-hidden group rounded-2xl">

            <div className="absolute -right-32 -bottom-32 w-96 h-96 bg-[#FF5722]/20 rounded-full blur-[100px] pointer-events-none"></div>
            <p className="text-[#FF5722] text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-4 flex items-center gap-3">
              <span className="w-8 h-px bg-[#FF5722]"></span>
              FOUNDATION AI model
            </p>
            <h3 className="text-3xl md:text-6xl font-black tracking-tighter text-white mb-6">OpsUnity AI</h3>
            <p className="text-zinc-300 text-sm md:text-xl leading-relaxed max-w-3xl mb-4 text-justify">
              The sovereign foundation powered by a compiled deterministic runtime (zero-token hot path) with local LLM exception handling, hardware-bounded throughput, and no per-token API billing. Every JSPARK product runs on it.
            </p>
          </motion.div>

          {/* Core Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {supportingProducts.map((product) => (
              <motion.div
                key={product.id}
                variants={item}
                className="relative p-10 border border-zinc-800 bg-[#050505] hover:bg-[#0A0A0A] transition-colors group flex flex-col rounded-2xl overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-px bg-[#FF5722] opacity-0 group-hover:opacity-100 group-hover:translate-y-[400px] transition-all duration-1000 ease-out z-0"></div>
                <p className="text-zinc-400 text-[9px] font-bold tracking-[0.3em] uppercase mb-4 relative z-10">CORE PRODUCT</p>
                <h3 className="text-3xl font-black tracking-tighter text-white mb-2 relative z-10">{product.name}</h3>
                <p className="text-[#FF5722] font-mono text-[9px] tracking-widest uppercase mb-6 relative z-10">{product.tag}</p>
                <p className="text-zinc-400 text-sm leading-relaxed relative z-10 flex-grow text-justify">
                  {product.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
