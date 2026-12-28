import { IndustriesHero } from '../features/marketing/components/Industries/IndustriesHero'
import { IndustriesCTA } from '../features/marketing/components/Industries/IndustriesCTA'
import { IndustryBlock } from '../features/marketing/components/Industries/IndustryBlock'

const industryData = [
  {
    id: "defence",
    title: "Defence & Security (Target / Pilot)",
    products: "OPSVISION, OPSMIND, OPSUNITY HYDRA, OPSUNITY AI",
    body: "Sovereign, on-premises intelligence for military and defence operations with air-gapped mode supported for isolated installations.",
    whatYouGet: ["Real-time threat detection", "Secure on-premises reasoning", "Strategic terrain & hydrology forecasting"],

    reverse: false
  },
  {
    id: "homeland-security",
    title: "Homeland Security (Live)",
    products: "OPSVISION, OPSMIND, OPSUNITY AI",
    body: "Total operational comprehension fusing intelligence and response. Live across UP 112 (75 districts) and NCRB NAFIS (36 States & UTs).",
    whatYouGet: ["Offender Intelligence", "Response Optimisation (< 6 min)", "Multi-Source Surveillance"],

    reverse: true
  },
  {
    id: "disaster-management",
    title: "Disaster Management (Pilot-Ready · IMD Tech Assessment)",
    products: "OPSUNITY HYDRA, OPSUNITY AI",
    body: "The state sees the flood before the river does. Basin-level forecasting for rainfall, floods, and landslides, up to 12 hours ahead.",
    whatYouGet: ["Up to 12 hours advance warning", "Basin-level forecasting", "Resource pre-positioning"],

    reverse: false
  },
  {
    id: "critical-infrastructure",
    title: "Critical Infrastructure & Energy Systems (Target / Pilot)",
    products: "OPSVISION, OPSMIND",
    body: "OpsVision and OpsMind for power utilities, water, transport, and telecom—flagging AT&C losses and digitizing engineering archives.",
    whatYouGet: ["Outage forecasting", "AT&C loss flagging", "Archive digitization"],

    reverse: true
  }
]

export default function Industries() {
  return (
    <div className="bg-[#0B0C10] relative z-10 w-full min-h-screen">
      <IndustriesHero />
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16 py-12 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
          {industryData.map(data => (
            <IndustryBlock key={data.id} data={data} />
          ))}
        </div>
      </div>
      <IndustriesCTA />
    </div>
  )
}
