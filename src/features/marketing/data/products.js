export const detailedProducts = [
  {
    id: "opsunity-hydra",
    eyebrow: "INDIGENOUS AI-ENABLED HYDROLOGY MODEL",
    name: "OpsUnity Hydra",
    shortBody: "Hydra forecasts rainfall, floods, flash floods, and rainfall-induced landslides at basin level with up to 12 hours advance warning (basin-dependent).",
    body: "Hydra forecasts rainfall, floods, flash floods, and rainfall-induced landslides at basin level with up to 12 hours advance warning (basin-dependent). It has mapped over 3 million rivers and streams to trace where every drop of rain lands and where it flows. April 2026 IMD Technical Assessment Certificate (retrospective PoC on the August 2025 Dharali flash flood, Uttarkashi). Sovereign on-premises core separated from agency alert gateways (SMS/CAP).",
    whatItDoes: [
      { title: "Point-Level Rainfall Forecasting", desc: "Predicts rain where it falls, not where the nearest station sits" },
      { title: "Flood and Flash-Flood Prediction", desc: "Basin-level warnings hours ahead of impact" },
      { title: "Landslide Early Warning", desc: "Rainfall-induced slope failure flagged before the hillside moves" },
      { title: "3 Million+ Streams Mapped", desc: "Every stream traced from catchment to confluence" },
      { title: "Sovereign On-Premises Core", desc: "Core hydrology engine runs on-premises inside state infrastructure, separated from agency alert gateways" },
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
      { title: "Data collection", desc: "Live IMD AWS, Doppler radar, and satellite precipitation feeds. Terrain and DEM." },
      { title: "Prediction engine", desc: "OpsUnity Hydra, our indigenous AI-enabled hydrology model, forecasts flash floods, extreme rainfall, and rainfall-induced landslides." },
      { title: "District Localisation", desc: "Risk mapped to the district, the village, and the valley. The warning names the place and the hour." },
      { title: "Delivery", desc: "On-premises DM control room dashboard connected to external SDMA, SMS, and CAP broadcast gateways." },
    ],
    stats: [
      { value: "3M+", label: "RIVERS AND STREAMS MAPPED", color: "orange" },
      { value: "Up to 12h", label: "ADVANCE WARNING (BASIN-DEPENDENT)", color: "black" },
      { value: "Apr 2026", label: "IMD TECH ASSESSMENT CERT.", color: "orange" },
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
      { title: "Power and Utility Intelligence", desc: "Outages forecast, demand balanced, distribution optimised, AT&C losses flagged/reduced (Target & Pilot sectors)" },
      { title: "Multi-Source Surveillance", desc: "Social, satellite, and drone signals fused into one live picture" },
      { title: "Any Domain, One Engine", desc: "If it generates operational data, OpsVision comprehends it" },
    ],
    builtFor: [
      { title: "Defence & Homeland Security", desc: "Tactical surveillance, perimeter watch, and mission dispatch command" },
      { title: "Police and Emergency Response (Live)", desc: "District to state command, live across 75 districts in UP (24 crore+ citizens served, < 6 min avg dispatch)." },
      { title: "Crime Records and Investigation (Live)", desc: "Automated profile generation and cross-state repeat offender tracing across 36 States & UTs in NCRB NAFIS." },
      { title: "Power and Utilities (Target / Pilot)", desc: "Discoms, transmission, and generation under continuous watch for AT&C loss flagging." },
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
      { value: "24 CR+", label: "CITIZENS SERVED", color: "black" },
      { value: "1.34 CR+", label: "OFFENDER RECORDS", color: "orange" },
      { value: "0 Calls", label: "EXTERNAL CALLS IN AIR-GAPPED MODE", color: "black" },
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
      { value: "90%", label: "BENCHMARK SPEEDUP (INTERNAL)", color: "black" },
      { value: "100%", label: "SOURCE-CITED RESPONSES", color: "orange" },
    ]
  },
  {
    id: "opsunity-ai",
    eyebrow: "THE SOVEREIGN AI FOUNDATION LAYER",
    name: "OpsUnity AI",
    shortBody: "The sovereign AI operating system powered by a compiled deterministic runtime (zero-token hot path) with local LLM exception handling.",
    body: "The AI operating system that powers every JSPARK product. Built on a compiled deterministic runtime (zero-token hot path) with local LLM exception handling, hardware-bounded throughput, and no per-token API billing. Runs sovereign on-premises with air-gapped mode supported for isolated installations.",
    whatItDoes: [
      { title: "Sovereign on-premises deployment on your hardware, with air-gapped mode for isolated installations", desc: "" },
      { title: "Compiled deterministic runtime (zero-token hot path) with local LLM exception handling", desc: "" },
      { title: "Sub-5ms latency on compiled rule triggers across fused operational records and sensor feeds", desc: "" },
      { title: "Answers any operational question in plain language, with source-cited evidence behind it", desc: "" },
      { title: "No per-token API billing: hardware-bounded throughput under one institutional licence", desc: "" },
    ],
    builtFor: [
      { title: "Defence and Homeland Security", desc: "Intelligence that never leaves the base" },
      { title: "State and National Government", desc: "District to national command on one system" },
      { title: "Disaster Management", desc: "Forecast, warn, and coordinate from one brain" },
      { title: "Critical Infrastructure", desc: "Power, water, transport, and telecom under continuous watch" },
    ],
    video: "/assets/opsunity.mp4",
    howItWorks: [
      { title: "Bare-Metal Orchestration", desc: "Deploys on-premises across bare-metal server racks and edge nodes, with air-gapped mode for isolated networks." },
      { title: "Compiled Deterministic Runtime", desc: "Executes routine rules on a zero-token hot path with sub-5ms compiled rule trigger latency." },
      { title: "Local LLM Exception Handling", desc: "Invokes local sovereign models only for unstructured reasoning and exception handling." },
      { title: "Verified Action Loop", desc: "Dispatches commands, triggers fail-safe protocols, and updates command staff in real time." },
    ],
    stats: [
      { value: "0 Calls", label: "EXTERNAL CALLS IN AIR-GAPPED MODE", color: "orange" },
      { value: "Zero-Token", label: "COMPILED HOT PATH", color: "black" },
      { value: "72 Hours", label: "GUIDED PILOT DEMO (NDA-FIRST)", color: "black" },
      { value: "100%", label: "MADE IN INDIA", color: "orange" },
    ]
  }
];
