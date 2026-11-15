export type EngagementModel = {
  slug: string;
  title: string;
  short: string;
  tagline: string;
  headline: string;
  summary: string;
  intro: string[];
  modes: { title: string; body: string; points?: string[] }[];
  coverage?: string[];
  stats: { value: string; label: string; source?: string }[];
  faqs: { question: string; answer: string }[];
};

export const engagementModels: EngagementModel[] = [
  {
    slug: "consulting-professional-services",
    title: "Consulting & Professional Services",
    short: "Consulting",
    tagline: "For the initiative that keeps getting pushed.",
    headline: "Consulting and delivery for the work that matters most.",
    summary:
      "Advisory, technology integration, and specialist talent to close the gap between the roadmap and the work.",
    intro: [
      "Every IT organization has at least one important initiative that keeps getting pushed because the internal team lacks the bandwidth or specialist depth to finish it.",
      "Inline Systems brings the resources to shape the strategy, implement the technology, and supply vetted expertise — with predictable pricing, transparent milestones, and an accountable delivery team.",
    ],
    modes: [
      {
        title: "Advisory & strategy",
        body: "Align leadership on where to invest, what to sequence, and what can wait. Roadmaps built for your business and budget that your team can defend and execute.",
        points: [
          "AI readiness and data maturity evaluations",
          "Cloud strategy and modernization roadmaps",
          "Digital workplace and customer experience strategy",
          "Security reviews and compliance planning",
          "Technology and architecture assessments",
        ],
      },
      {
        title: "Technology integration & delivery",
        body: "Turn the roadmap into operational reality with predictable pricing, transparent milestones, and delivery by certified engineers working alongside your team.",
        points: [
          "AI and data solution delivery",
          "Application development and modernization",
          "Cloud migration and multi-cloud integration",
          "Network, SD-WAN, and SASE design and deployment",
          "Security engineering and SOC enablement",
          "UCaaS and CCaaS implementations",
        ],
      },
      {
        title: "Talent solutions",
        body: "Close capacity and skills gaps without the overhead of permanent hiring. Vetted specialists aligned to your environment and integrated with your team.",
        points: [
          "AI and automation",
          "Application development",
          "Cloud and infrastructure",
          "Cybersecurity",
          "Data and analytics",
          "Network engineering",
        ],
      },
    ],
    stats: [
      { value: "2020", label: "founded in Bengaluru", source: "Inline Systems" },
      { value: "6", label: "solution areas", source: "Inline Systems" },
      { value: "24", label: "solutions across the portfolio", source: "Inline Systems" },
    ],
    faqs: [
      {
        question: "Can we engage Inline Systems for a single project?",
        answer:
          "Yes. A defined engagement can stand alone — an assessment, an implementation, or a fixed-fee advisory. There is no requirement to use other Inline Systems services.",
      },
      {
        question: "How is Inline Systems advisory priced?",
        answer:
          "Advisories are typically time-bound, fixed-fee engagements designed to answer a specific strategic question quickly. Larger delivery work is scoped by milestones and priced transparently.",
      },
    ],
  },
  {
    slug: "managed-services",
    title: "Managed Services",
    short: "Managed Services",
    tagline: "Stay in control. Stop chasing incidents.",
    headline: "Managed services built for where your business is going.",
    summary:
      "24x7 monitoring, management, and operational support across the full technology stack — co-managed or fully managed.",
    intro: [
      "Running modern infrastructure is a 24x7 responsibility. Managing alerts, patching systems, and chasing incidents leaves little room for the strategic work that drives growth.",
      "Inline Systems takes on that weight with clear SLAs, a dedicated service delivery manager, and a coverage model that fits how your team works. Choose backstop coverage, co-management, or full management.",
    ],
    modes: [
      {
        title: "Backstop coverage",
        body: "Your team leads. We cover the rest: after-hours monitoring, on-call response, and specialist depth for situations your team doesn't encounter often enough to stay sharp on.",
      },
      {
        title: "Co-management",
        body: "Shared responsibility on your terms. We divide the work with your team, offloading what grinds you down while you keep ownership of what matters most.",
      },
      {
        title: "Full management",
        body: "We take complete responsibility — monitoring, maintenance, incident response, and continuous improvement — backed by clear SLAs and a dedicated Service Delivery Manager.",
      },
    ],
    coverage: [
      "Cloud platforms and hybrid infrastructure",
      "Network, wireless, and SD-WAN",
      "Security operations and managed detection",
      "Applications and databases",
      "Digital workplace and voice",
      "Backup, recovery, and business continuity",
    ],
    stats: [
      { value: "24x7x365", label: "monitoring and response coverage", source: "Inline Systems" },
      { value: "SLA", label: "documented response and resolution targets", source: "Inline Systems" },
      { value: "Co-managed", label: "or fully managed, scoped to your team", source: "Inline Systems" },
    ],
    faqs: [
      {
        question: "How is the service commitment defined?",
        answer:
          "Service levels, escalation paths, and remedies are written into the agreement and reviewed with your team. Coverage can be scoped by technology, site, or time window.",
      },
      {
        question: "Do we have to move everything to Inline Systems?",
        answer:
          "No. Coverage can be scoped by technology, site, or time window. Many clients begin with a single domain such as networking or security operations and expand from there.",
      },
    ],
  },
  {
    slug: "technology-procurement",
    title: "Technology Procurement",
    short: "Procurement",
    tagline: "The right technology, sourced and delivered.",
    headline: "Technology procurement with someone in your corner.",
    summary:
      "Vendor-agnostic sourcing for hardware, software, and services — with advisory, escalation, and delivery accountability.",
    intro: [
      "Most organizations approach procurement as a purchasing problem. The better question is who is in your corner when the purchase order closes.",
      "Inline Systems combines advisory, 29 platform and infrastructure partners, and engineering delivery so the technology you buy is the technology that fits — and someone is accountable when it needs to work.",
    ],
    modes: [
      {
        title: "Hardware",
        body: "Servers, storage, networking, end-user devices, and data center infrastructure from leading OEMs — configured and staged before delivery.",
      },
      {
        title: "Software & licensing",
        body: "Enterprise software, cloud subscriptions, and licensing agreements including renewals, true-ups, and optimization to avoid over- or under-licensing.",
      },
      {
        title: "Services & support",
        body: "Maintenance contracts, extended warranties, and vendor support agreements managed alongside procurement so coverage never lapses.",
      },
    ],
    stats: [
      { value: "7", label: "technology partner categories", source: "Inline Systems" },
      { value: "29", label: "platform and infrastructure partners", source: "Inline Systems" },
      { value: "Multi-vendor", label: "engineering across the stack", source: "Inline Systems" },
    ],
    faqs: [
      {
        question: "Is Inline Systems a value-added reseller?",
        answer:
          "Inline Systems offers procurement, but it is not only a reseller. Clients can pair procurement with consulting, implementation, and managed services — or buy through procurement alone.",
      },
      {
        question: "How does Inline Systems get better pricing?",
        answer:
          "Purchasing through established partner relationships creates leverage, along with escalation paths and roadmap access with key vendors. Recommendations remain vendor-agnostic.",
      },
    ],
  },
];

export function getEngagementModel(slug: string) {
  return engagementModels.find((model) => model.slug === slug);
}

export const engagementComparison = [
  { label: "Pricing", direct: "List price or modest volume discount", inline: "Pricing leverage through partner relationships" },
  { label: "Support", direct: "Standard support queue", inline: "Escalation paths and vendor access" },
  { label: "Roadmap influence", direct: "No visibility into vendor decisions", inline: "Roadmap input through partner relationships" },
  { label: "Configuration", direct: "Vendor-recommended configuration", inline: "Vendor-agnostic guidance for your environment" },
  { label: "After purchase", direct: "On your own at deployment", inline: "Accountability through deployment and beyond" },
];
