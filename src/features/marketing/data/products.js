export const detailedProducts = [
  {
    id: "opsunity-hydra",
    eyebrow: "INDIA'S FIRST AI HYDROLOGY MODEL",
    name: "OpsUnity Hydra",
    shortBody: "Hydra forecasts rainfall, floods, flash floods, and rainfall-induced landslides at basin level, hours before impact.",
    body: "Hydra forecasts rainfall, floods, flash floods, and rainfall-induced landslides at basin level, hours before impact. It has mapped over 3 million rivers and streams to trace where every drop of rain lands and where it flows. Forecast outcomes verified by the India Meteorological Department. Fully air-gapped, built for the state that must act before the water arrives.",
    whatItDoes: [
      { title: "Point-Level Rainfall Forecasting", desc: "Predicts rain where it falls, not where the nearest station sits" },
      { title: "Flood and Flash-Flood Prediction", desc: "Basin-level warnings hours ahead of impact" },
      { title: "Landslide Early Warning", desc: "Rainfall-induced slope failure flagged before the hillside moves" },
      { title: "3 Million+ Streams Mapped", desc: "Every stream traced from catchment to confluence" },
      { title: "Sovereign and Air-Gapped", desc: "Runs inside the state's own walls, no external dependency" },
    ],
    builtFor: [
      { title: "Defence & Armed Forces", desc: "Tactical riverine terrain intelligence, all-weather passability, and remote outpost flood warning" },
      { title: "State Disaster Management Authorities", desc: "Early warning, evacuation timing, resource pre-positioning" },
      { title: "Meteorological and Hydrological Agencies", desc: "Basin-level forecasts on their own infrastructure" },
      { title: "District Administrations", desc: "Real-time flood and landslide risk for every tehsil" },
      { title: "Hydropower, Irrigation, and Infrastructure", desc: "Reservoir, road, and rail decisions ahead of the monsoon" },
    ],
    video: "/assets/opshydra_gif.mp4",
    howItWorks: [
      { title: "Data collection", desc: "IMD AWS, radar, and satellite precipitation. Terrain and DEM. " },
      { title: "Prediction engine", desc: "OpsUnity Hydra, India's first AI-enabled hydrology model, forecasts flash floods, extreme rainfall, and rainfall-induced landslides." },
      { title: "District Localisation", desc: "Risk mapped to the district, the village, and the valley. The warning names the place and the hour." },
      { title: "Delivery", desc: "DM control room dashboard, SDMA channels, SMS, and other broadcast. On-premises, air-gapped." },
    ],
    stats: [
      { value: "3M+", label: "RIVERS AND STREAMS MAPPED", color: "orange" },
      { value: "12h+", label: "ADVANCE WARNING", color: "black" },
      { value: "100%", label: "SOURCE TRACED", color: "orange" },
      { value: "100%", label: "MADE IN INDIA", color: "black" },
    ]
  },
  {
    id: "opsvision",
    eyebrow: "SOVEREIGN OPERATIONAL INTELLIGENCE",
    name: "OpsVision",
    shortBody: "OpsVision is a domain-agnostic, ontology-driven operational intelligence engine. It fuses every asset, event and signal into one living model of your operation, runs entirely within your walls, and answers in seconds.",
    body: "OpsVision is a domain-agnostic, ontology-driven operational intelligence engine. It fuses every asset, event and signal into one living model of your operation, runs entirely within your walls, and answers in seconds. Domain-agnostic by design: the same engine that advises police vehicle placement across 75 districts runs outage prediction for a power utility.",
    whatItDoes: [
      { title: "Response and Asset Optimisation", desc: "Offender Intelligence · One fingerprint match inside NAFIS reveals repeat offender, pattern, and next incident" },
      { title: "Power and Utility Intelligence", desc: "Outages forecast, demand balanced, distribution optimised, losses closed" },
      { title: "Multi-Source Surveillance", desc: "Social, satellite, and drone signals fused into one live picture" },
      { title: "Any Domain, One Engine", desc: "If it generates operational data, OpsVision comprehends it" },
    ],
    builtFor: [
      { title: "Defence & Homeland Security", desc: "Tactical surveillance, perimeter watch, and mission dispatch command" },
      { title: "Police and Emergency Response", desc: "District to state command, live across 75 districts in UP." },
      { title: "Crime Records and Investigation", desc: "Automated profile generation and cross-state repeat offender tracing." },
      { title: "Power and Utilities", desc: "Discoms, transmission, and generation under continuous watch" },
      { title: "Critical Operations", desc: "Water, transport, telecom, healthcare, manufacturing, and logistics." },
    ],
    video: "/assets/opsvision.mp4",
    howItWorks: [
      { title: "Data Ingestion", desc: "Connects data from sensors, IoT, ERP, GIS, surveillance and other operational systems." },
      { title: "Data Unification", desc: "Breaks data silos through seamless ingestion, normalisation, enrichment & cross-domain correlation." },
      { title: "AI Intelligence", desc: "Analyzes patterns, detects anomalies, forecasts demand and risks, and generates intelligent advisories." },
      { title: "Decision & Action", desc: "Delivers alerts, recommendations & workflow triggers, integrated with operational platforms, field tools & command centres." },
    ],
    stats: [
      { value: "24 CR+", label: "CITIZENS COVERAGE", color: "black" },
      { value: "1.34 CR+", label: "OFFENDER RECORDS", color: "orange" },
      { value: "Sovereignty", label: "0 EXTERNAL CALLS, EVER", color: "black" },
      { value: "23% → 4%", label: "MISROUTED EMERGENCY CALLS", color: "orange" },
    ]
  },
  {
    id: "opsmind",
    eyebrow: "SOVEREIGN DOCUMENT INTELLIGENCE",
    name: "OpsMind",
    shortBody: "Reads what machines cannot. Understands engineering drawings, schematics, and legacy archives at the level of a domain engineer.",
    body: "Reads what machines cannot. It understands engineering drawings too complex for OCR, schematics only a veteran engineer could parse, and archives nobody alive remembers. OpsMind understands them at the level of a domain engineer and answers questions about them like a conversation. Every answer traced to its source. Every document stays inside your walls.",
    whatItDoes: [
      { title: "Reads Complex Engineering Drawings", desc: "P&IDs, GA drawings, schematics, and wiring diagrams understood, not just scanned" },
      { title: "Understands Like a Domain Engineer", desc: "Components, tolerances, dependencies, and revisions interpreted in context" },
      { title: "Conversational Query", desc: "Ask any question across thousands of documents, get the answer with the page it came from" },
      { title: "Archive Recovery", desc: "Decades of scanned, faded, and handwritten records made searchable and usable." },
    ],
    builtFor: [
      { title: "Defence and Aerospace", desc: "Classified technical manuals and legacy platform documentation" },
      { title: "Power, Oil, Gas, and Manufacturing", desc: "Plant drawings, compliance records, and engineering archives" },
      { title: "Infrastructure and PSUs", desc: "Tender documents, DPRs, and regulatory filings" },
      { title: "Engineers, Auditors, and Legal Teams", desc: "Large document sets answered in seconds" },
    ],
    video: "/assets/opsmind.mp4",
    howItWorks: [
      { title: "Multi-Modal Ingestion", desc: "High-resolution scanning and ingestion of blueprints, P&IDs, wiring schematics, and legacy PDFs." },
      { title: "Spatial & Domain Vectorization", desc: "Vectorizes structural relationships, tolerances, component symbols, and drawing annotations." },
      { title: "Sovereign Reasoning Engine", desc: "Domain-trained models cross-reference revisions, specs, and engineering standards air-gapped on-premise." },
      { title: "Source-Traced Answers", desc: "Generates precise engineering answers with exact page, coordinate, and revision citations." },
    ],
    stats: [
      { value: "90%", label: "FASTER PROCESSING", color: "black" },
      { value: "100%", label: "SOURCE-TRACED ANSWERS", color: "orange" },
    ]
  },
  {
    id: "opsunity-ai",
    eyebrow: "THE SOVEREIGN AI FOUNDATION LAYER",
    name: "OpsUnity AI",
    shortBody: "The sovereign AI operating system powering every JSPARK product. Agent swarms and language models running entirely inside your walls.",
    body: "The AI operating system that powers every JSPARK product. Agent swarms, quant engines, mathematical models, and language models, all inside your walls, with no token limits and no external calls. It reasons at whatever depth the mission demands and never asks permission from a server outside your command.",
    whatItDoes: [
      { title: "Runs fully air-gapped on your hardware, from edge to command centre", desc: "" },
      { title: "Deploys a swarm of specialist AI agents that plan, execute, and verify operational workflows autonomously", desc: "" },
      { title: "Fuses structured records, sensor feeds, imagery, documents, and human reports into one operational memory", desc: "" },
      { title: "Answers any operational question in plain language, with the evidence behind it", desc: "" },
      { title: "Unmetered: one licence, unlimited queries, unlimited depth", desc: "" },
    ],
    builtFor: [
      { title: "Defence and Homeland Security", desc: "Intelligence that never leaves the base" },
      { title: "State and National Government", desc: "District to national command on one system" },
      { title: "Disaster Management", desc: "Forecast, warn, and coordinate from one brain" },
      { title: "Critical Infrastructure", desc: "Power, water, transport, and telecom under continuous watch" },
    ],
    video: "/assets/opsunity.mp4",
    howItWorks: [
      { title: "Bare-Metal Orchestration", desc: "Deploys across air-gapped server racks and edge computing nodes with zero internet dependency." },
      { title: "Agent Swarm Allocation", desc: "Spawns autonomous specialist agents that inspect, compute, and verify mission objectives." },
      { title: "Context Fusion Memory", desc: "Synthesizes multi-source operational data into a unified, high-speed knowledge matrix." },
      { title: "Autonomous Action Loop", desc: "Dispatches commands, triggers fail-safe protocols, and updates command staff in real time." },
    ],
    stats: [
      { value: "Zero", label: "EXTERNAL CALLS", color: "orange" },
      { value: "Unlimited", label: "QUERIES AND DEPTH", color: "black" },
      { value: "72 Hours", label: "TO MISSION-READY", color: "black" },
      { value: "100%", label: "MADE IN INDIA", color: "orange" },
    ]
  }
];
