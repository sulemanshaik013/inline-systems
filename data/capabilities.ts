import type { LucideIcon } from "lucide-react";
import { AppWindow, Brain, Cloud, Headphones, Server, Shield } from "lucide-react";

export type Offering = { title: string; body: string };
export type Stat = { value: string; label: string; source?: string };
export type Faq = { question: string; answer: string };

export type Solution = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  intro: string;
  pressures: string[];
  approach: Offering[];
  offerings: Offering[];
  outcomes: string[];
};

export type Capability = {
  slug: string;
  title: string;
  short: string;
  headline: string;
  tagline: string;
  summary: string;
  intro: string[];
  pressure: { title: string; body: string };
  approach: Offering[];
  stats: Stat[];
  faqs: Faq[];
  solutions: Solution[];
  icon: LucideIcon;
  partners: string[];
};

export const capabilities: Capability[] = [
  {
    slug: "ai-and-data",
    title: "AI & Data",
    short: "AI & Data",
    headline: "Build your AI and data foundation",
    tagline: "Real AI outcomes start with the right foundation.",
    summary: "Strategy, data engineering, AI infrastructure, and governance that move AI from pilot to production.",
    intro: [
      "You know what AI and data are supposed to deliver. The harder question is what it takes to realize that value: the strategy that prioritizes the right investments, the infrastructure that can scale them, the data foundation that makes them trustworthy, and the governance that keeps them safe.",
      "Inline Systems works across six connected disciplines — strategy, agents and automation, infrastructure, data engineering, analytics, and governance — then stays with you through production. Start anywhere; the work is sequenced around your business objectives.",
    ],
    pressure: {
      title: "Pilots are not the problem. The foundation is.",
      body: "Most AI programs stall because the data wasn't ready, the infrastructure couldn't scale, or the strategy never became a funded, executable plan. We start by finding the breakpoints — then build through them.",
    },
    approach: [
      {
        title: "Find the breakpoints",
        body: "A structured read on data readiness, infrastructure capacity, governance, and the use cases that can actually reach production.",
      },
      {
        title: "Sequence the investment",
        body: "A prioritized roadmap that ties each step to a measurable business outcome — not a platform decision looking for a problem.",
      },
      {
        title: "Engineer and operate",
        body: "Pipelines, AI-ready compute, agents, and governance built by the same team that runs them in production.",
      },
    ],
    stats: [
      { value: "80%", label: "of AI projects fail to move beyond the pilot stage", source: "Deloitte, State of AI in the Enterprise, 2026" },
      { value: "52%", label: "cite data quality as the number one barrier to AI adoption", source: "Coder, Enterprise AI Adoption, 2024" },
      { value: "20%", label: "of organizations see revenue growth from AI", source: "Boston Consulting Group, 2024" },
    ],
    faqs: [
      {
        question: "Where should an organization start with AI?",
        answer:
          "Most engagements start with an assessment of the current data and infrastructure estate mapped to two or three business use cases. That produces a prioritized roadmap, a realistic cost model, and a clear answer on what must be fixed before scale.",
      },
      {
        question: "Do we need to replace our existing platforms?",
        answer:
          "Rarely. Inline Systems works with the cloud, data, and model platforms you already use, then adds the architecture, governance, and operational model needed to run AI safely. The approach builds on what works rather than restarting.",
      },
      {
        question: "How does Inline Systems govern AI risk?",
        answer:
          "Governance is designed in from the start: data lineage and quality controls, access policy, model oversight, AI risk assessment, and audit-ready documentation aligned to frameworks such as the NIST AI Risk Management Framework.",
      },
    ],
    partners: ["AWS", "Microsoft", "HPE", "Dell", "Nutanix", "NetApp"],
    icon: Brain,
    solutions: [
      {
        slug: "ai-and-data-strategy",
        title: "AI & Data Strategy",
        tagline: "Decide where AI earns its place.",
        summary: "Prioritize use cases, size the data foundation, and sequence AI investment against business outcomes.",
        intro:
          "Strategy work should end with a funded, executable plan — not a slide deck. Inline Systems evaluates your data estate, infrastructure, and operating model, then sequences the work around the outcomes leadership has committed to.",
        pressures: [
          "AI ambition is running ahead of the data, controls, and operating model required to support it.",
          "Use cases are multiplying faster than the organization can fund, staff, or govern them.",
          "Platform decisions are being made before workload and ROI requirements are understood.",
        ],
        approach: [
          { title: "Assess readiness", body: "A structured view of data maturity, infrastructure capacity, security posture, and skills across the organization." },
          { title: "Prioritize by value", body: "Use cases scored on business impact, feasibility, risk, and time to production — with the dependencies made explicit." },
          { title: "Build the roadmap", body: "A sequenced, costed plan tied to measurable outcomes, with decision points your leadership team can defend." },
        ],
        offerings: [
          { title: "AI Maturity Diagnostic", body: "A rapid read on readiness across six pillars, returning a prioritized view of the gaps to close before scaling investment." },
          { title: "AI & Data Maturity Assessment", body: "A deeper current-state assessment across both AI and data dimensions, benchmarked against your stated ambitions." },
          { title: "Use-case portfolio design", body: "A scored portfolio of opportunities with owner, value case, dependencies, and a realistic path to production." },
          { title: "AI operating model", body: "Decision rights, funding, governance forums, and delivery structure designed for how your organization actually works." },
        ],
        outcomes: [
          "A defensible answer on where to invest first",
          "Fewer pilots that never reach production",
          "A roadmap the board can fund and the team can execute",
        ],
      },
      {
        slug: "ai-agents-and-automation",
        title: "AI Agents & Automation",
        tagline: "Agents that do real work — under controls you can audit.",
        summary: "Design, build, and operate enterprise agents that automate end-to-end business processes securely.",
        intro:
          "An agent is only useful when it is trustworthy in production. Inline Systems builds agents on the models and clouds you already use, with the guardrails, evaluation, and operational ownership required to run them safely.",
        pressures: [
          "Agent demos look impressive but rarely survive contact with real systems and permissions.",
          "Teams cannot answer who approved an action, what data it touched, or how it is monitored.",
          "Automation is being added one task at a time without redesigning the process around it.",
        ],
        approach: [
          { title: "Map the process", body: "Understand the work end to end — systems, handoffs, exceptions, and the decisions that must stay with a person." },
          { title: "Build with guardrails", body: "Scoped permissions, retrieval controls, evaluation frameworks, and human-in-the-loop checkpoints designed in from day one." },
          { title: "Operate and improve", body: "Monitoring, cost control, prompt and model updates, and an audit trail that holds up to review." },
        ],
        offerings: [
          { title: "Agent design and build", body: "Custom agents that carry context across systems and complete multi-step work within defined boundaries." },
          { title: "Workflow automation", body: "Process automation that removes manual handoffs in finance, operations, service, and IT workflows." },
          { title: "Evaluation and guardrails", body: "Test harnesses, red-teaming, access policy, and validation criteria measured before an agent goes live." },
          { title: "Managed agent operations", body: "Ongoing monitoring, incident response, model lifecycle, and cost governance for agents in production." },
        ],
        outcomes: [
          "Automation that survives audit and scale",
          "Measured reductions in manual effort",
          "Clear accountability for every agent action",
        ],
      },
      {
        slug: "ai-infrastructure",
        title: "AI Infrastructure",
        tagline: "Compute that keeps up with the models.",
        summary: "GPU-capable compute, high-throughput networking, and storage engineered for AI production workloads.",
        intro:
          "AI changes the shape of infrastructure: dense compute, fast fabric, and storage that can feed training and inference without becoming the bottleneck. Inline Systems designs that foundation across owned, colocated, and cloud environments.",
        pressures: [
          "Existing data center infrastructure was never sized for GPU density, power, or cooling.",
          "Storage and network throughput limit model performance before compute does.",
          "Capacity decisions are being made without a clear view of workload demand or cost per outcome.",
        ],
        approach: [
          { title: "Model the demand", body: "Profile training, fine-tuning, and inference workloads to establish realistic compute, memory, and throughput targets." },
          { title: "Engineer the environment", body: "Design compute, fabric, storage, power, and cooling as one system — with room to grow by generation." },
          { title: "Operate for efficiency", body: "Utilization reporting, workload placement, and lifecycle planning that keep expensive capacity productive." },
        ],
        offerings: [
          { title: "AI-ready data center design", body: "GPU-capable compute, high-throughput networking, and storage sized for production AI — owned, colocated, or hybrid." },
          { title: "AI factory architecture", body: "A repeatable reference architecture that connects data, compute, and governance into a production platform." },
          { title: "Hybrid AI infrastructure", body: "Workload placement across private infrastructure and public cloud, with consistent controls and cost visibility." },
          { title: "Infrastructure as a Service", body: "Enterprise infrastructure consumed as a managed service, with predictable cost and Inline Systems operating the environment." },
        ],
        outcomes: [
          "Capacity that is ready before the use case lands",
          "Predictable cost per workload",
          "A platform that scales by generation, not by rebuild",
        ],
      },
      {
        slug: "data-engineering-architecture",
        title: "Data Engineering & Architecture",
        tagline: "Turn enterprise data into something AI can use.",
        summary: "Pipelines, lakehouse architecture, and modeling that make enterprise data usable at scale.",
        intro:
          "AI and analytics inherit whatever quality the data layer provides. Inline Systems engineers the pipelines, zones, and models that turn fragmented source systems into governed, AI-ready data products.",
        pressures: [
          "Data is trapped across disconnected systems and inconsistent definitions.",
          "Batch pipelines cannot support the freshness AI and analytics now require.",
          "Every new use case rebuilds the same integration work from scratch.",
        ],
        approach: [
          { title: "Architect the estate", body: "Define the lakehouse, zones, data products, and integration patterns that fit your platforms and skills." },
          { title: "Engineer the pipelines", body: "Build reliable batch and streaming pipelines with quality checks, lineage, and operational monitoring." },
          { title: "Productise the data", body: "Curated, documented datasets aligned to the KPIs and use cases the business actually manages." },
        ],
        offerings: [
          { title: "Data platform architecture", body: "Bronze, silver, and gold zones with governance built in and an AI-ready structure from day one." },
          { title: "Pipeline engineering", body: "Ingestion, transformation, orchestration, and quality controls across cloud and on-premises sources." },
          { title: "Data modernization", body: "Migration from legacy warehouses and siloed platforms to a cloud-ready, governed architecture." },
          { title: "Real-time data", body: "Streaming patterns for operational analytics, personalization, and AI inference that cannot wait for a nightly load." },
        ],
        outcomes: [
          "One governed source of trusted data",
          "Faster onboarding for every new use case",
          "Less time spent reconciling, more time analyzing",
        ],
      },
      {
        slug: "analytics-business-intelligence",
        title: "Analytics & Business Intelligence",
        tagline: "Get insight to the people who act on it.",
        summary: "Modern BI platforms, executive reporting, and self-service analytics built on trusted data.",
        intro:
          "Reporting only creates value when people trust it and can reach it. Inline Systems modernizes the BI stack — from the semantic layer to executive dashboards — so decisions rest on a shared version of the truth.",
        pressures: [
          "Dashboards disagree, so teams keep their own spreadsheets.",
          "Report development is a bottleneck while business demand keeps rising.",
          "Executive reporting shows what happened, not what to do next.",
        ],
        approach: [
          { title: "Define the metrics", body: "Agree the definitions, owners, and dimensions behind the numbers before building anything." },
          { title: "Modernise the stack", body: "Consolidate platforms, design the semantic layer, and retire reports nobody uses." },
          { title: "Enable self-service", body: "Curated datasets, governed access, and enablement so business teams can answer their own questions." },
        ],
        offerings: [
          { title: "BI strategy and migration", body: "Platform assessment, consolidation, and migration with a reporting roadmap tied to decisions." },
          { title: "Executive dashboards", body: "High-signal reporting for leadership, built on governed metrics and designed for the question being asked." },
          { title: "Self-service enablement", body: "Semantic models, certified datasets, and training that make analytics usable beyond the BI team." },
          { title: "Advanced analytics", body: "Forecasting, segmentation, and embedded analytics built where they support a real operational decision." },
        ],
        outcomes: [
          "A single, trusted version of the numbers",
          "Faster answers without adding report backlog",
          "Analytics adoption that reaches the front line",
        ],
      },
      {
        slug: "data-governance-management",
        title: "Data Governance & Management",
        tagline: "Make trust a property of the data, not a promise.",
        summary: "Ownership, lineage, quality, privacy, and master data practices that keep data compliant and AI trustworthy.",
        intro:
          "Strong AI requires governed data. Inline Systems brings structure to ownership, lineage, quality, and privacy — building the compliance foundation that keeps regulated industries audit-ready as the data estate grows.",
        pressures: [
          "Nobody can trace a metric back to its source system and transformations.",
          "Data quality issues are discovered by customers before they are discovered internally.",
          "AI initiatives expand faster than the policies governing their data.",
        ],
        approach: [
          { title: "Establish ownership", body: "Define data domains, stewards, decision rights, and the policies that make accountability real." },
          { title: "Instrument the estate", body: "Lineage, cataloguing, quality rules, and classification that make the data estate observable." },
          { title: "Operate the controls", body: "Quality monitoring, privacy controls, and review cycles that keep governance current rather than theoretical." },
        ],
        offerings: [
          { title: "Data governance framework", body: "Domains, ownership, policy, and operating cadence aligned to your regulatory obligations." },
          { title: "Master data management", body: "Consistent customer, product, and supplier data across systems and business units." },
          { title: "Data quality engineering", body: "Rules, monitoring, and remediation workflows that catch issues before they reach a decision." },
          { title: "AI risk and privacy", body: "AI risk assessments, data privacy controls, and documentation that support audit and governance review." },
        ],
        outcomes: [
          "Audit-ready data documentation",
          "Trustworthy inputs for analytics and AI",
          "Clear accountability across data domains",
        ],
      },
    ],
  },
  {
    slug: "applications",
    title: "Applications",
    short: "Applications",
    headline: "Stronger applications. A stronger foundation.",
    tagline: "Assess, modernize, and manage your applications with one accountable partner.",
    summary: "Modernise legacy systems, build cloud-native applications, and manage the portfolio end to end.",
    intro: [
      "Your application backlog is more than an IT problem. When applications lag behind the business, releases slow, maintenance costs climb, and security exposure widens.",
      "Inline Systems manages the full application lifecycle with security and AI readiness built into every phase — assessing the portfolio, modernizing what matters, building what is missing, and operating what is live.",
    ],
    pressure: {
      title: "Technical debt is a tax on every initiative.",
      body: "Every application was built for a moment in time. When the gap between that moment and today goes unaddressed, you pay in cloud bills, security exposure, lost productivity, and missed opportunity.",
    },
    approach: [
      {
        title: "Assess the portfolio",
        body: "Condition, cost, risk, business value, and dependencies — a defensible view of where modernization investment should go first.",
      },
      {
        title: "Choose the path per application",
        body: "Rehost, replatform, refactor, rebuild, or retire. There is no universal answer, and a portfolio rarely needs one.",
      },
      {
        title: "Stay accountable after go-live",
        body: "The engineering bench that builds the application can support it in production, keeping institutional knowledge with the system.",
      },
    ],
    stats: [
      { value: "40%+", label: "of IT budgets consumed by technical debt in more than half of organizations", source: "2024 survey cited by vFunction" },
      { value: "40–60%", label: "faster release cycles after legacy modernization, 2022–2025", source: "BayOne business case analysis, 2025" },
      { value: "30–50%", label: "lower application maintenance and running costs after modernization", source: "IBM Consulting" },
    ],
    faqs: [
      {
        question: "How do we decide which applications to modernize first?",
        answer:
          "A portfolio assessment scores each application on business value, technical condition, security posture, cost, and dependencies. That produces a sequenced roadmap rather than a list of everything wrong.",
      },
      {
        question: "Do we have to rewrite everything?",
        answer:
          "No. Many applications only need replatforming or targeted hardening. Some need a full rebuild. Others should be retired or replaced. The right answer differs per application and per business case.",
      },
      {
        question: "Can Inline Systems support an application it did not build?",
        answer:
          "Yes. Inline Systems onboards existing applications, documents what isn't documented, stabilizes the environment, and then operates it with defined support tiers and resolution targets.",
      },
    ],
    partners: ["Microsoft", "AWS", "Red Hat", "Oracle", "Nutanix"],
    icon: AppWindow,
    solutions: [
      {
        slug: "application-modernization",
        title: "Application Modernization",
        tagline: "Modernize with security built in from the start.",
        summary: "Portfolio assessment, replatforming, refactoring, and rebuilds that reduce cost and risk.",
        intro:
          "Legacy applications carry decades of business logic and a growing security and maintenance burden. Inline Systems finds the right path for each application, then executes it without disrupting the business that depends on it.",
        pressures: [
          "Maintenance consumes the budget that should fund innovation.",
          "Releases take longer, and every change carries more risk.",
          "The platform cannot support acquisitions, new channels, or AI capabilities.",
        ],
        approach: [
          { title: "Assess every application", body: "Business value, technical condition, security posture, cost, and dependencies in one portfolio view." },
          { title: "Match the path to the case", body: "Rehost, replatform, refactor, rebuild, or retire — chosen on economics, risk, and business value." },
          { title: "De-risk the change", body: "Incremental delivery, automated regression testing, and rollback plans that keep the business running." },
        ],
        offerings: [
          { title: "Application portfolio assessment", body: "A structured diagnostic that produces a clear, defensible modernization roadmap." },
          { title: "Rehost & replatform", body: "Cloud migrations with the right level of change, from lift-and-shift to targeted replatforming." },
          { title: "Refactor & re-architect", body: "Modern frameworks, decoupled monoliths, and cloud-native services where they create real advantage." },
          { title: "Rebuild & replace", body: "Full rebuilds where the architecture cannot be salvaged or a replacement delivers a better long-term outcome." },
          { title: "Legacy hardening", body: "Source-code remediation, library upgrades, and security patching for systems that must stay in place." },
        ],
        outcomes: [
          "Lower run cost and faster release cycles",
          "A smaller, better-understood application estate",
          "Security and AI readiness designed in, not bolted on",
        ],
      },
      {
        slug: "application-development",
        title: "Application Development",
        tagline: "Build what the business actually needs.",
        summary: "Custom, cloud-native, low-code, and AI-enabled applications engineered to last.",
        intro:
          "A custom application built on the wrong architecture becomes tomorrow's legacy problem. Inline Systems starts with what the application must do, who it serves, and what it must integrate with — then builds for change.",
        pressures: [
          "Off-the-shelf software forces the business to work around the tool.",
          "Internal teams lack the capacity or specialist depth to deliver.",
          "Quick builds accumulate architectural debt that surfaces within a year.",
        ],
        approach: [
          { title: "Align before code", body: "Discovery workshops that surface requirements, constraints, and the definition of done before development starts." },
          { title: "Engineer for change", body: "Cloud-native architecture, clean integration boundaries, and delivery practices that keep releases safe." },
          { title: "Hand over or operate", body: "Documented systems, enabled teams, and an option for Inline Systems to support the application in production." },
        ],
        offerings: [
          { title: "Discovery & design workshop", body: "Stakeholder alignment on vision, requirements, priorities, and an actionable delivery path." },
          { title: "Custom application development", body: "End-to-end design, build, and deployment with integrated scrum teams across front end, back end, and mobile." },
          { title: "Cloud-native development", body: "Containerized, microservices-based applications that scale selectively and isolate failure." },
          { title: "Low-code & no-code", body: "Power Apps, Power Automate, and Copilot Studio solutions with architecture and governance." },
          { title: "AI-enabled applications", body: "Applications with AI embedded in the product and in the delivery process, without compromising governance." },
        ],
        outcomes: [
          "Software that fits how the business works",
          "Faster delivery without architectural shortcuts",
          "A clear path from build to production support",
        ],
      },
      {
        slug: "application-management-and-support",
        title: "Application Management & Support",
        tagline: "You focus on the business. We keep the applications running.",
        summary: "Monitoring, patching, incident response, and engineering support for your application portfolio.",
        intro:
          "When only a few people know how a critical application works, the business is one resignation away from a problem nobody can solve. Inline Systems provides tiered, accountable application support with the engineering depth to keep systems current.",
        pressures: [
          "Round-the-clock coverage requires headcount that is hard to justify.",
          "Patching and security remediation compete with feature work.",
          "Knowledge of the application sits with one or two people.",
        ],
        approach: [
          { title: "Onboard properly", body: "Document what isn't documented, stabilise the environment, and establish support boundaries." },
          { title: "Tier the coverage", body: "Support levels matched to application criticality — business hours through 24x7x365, onshore or offshore." },
          { title: "Keep it current", body: "Source-level patching, library upgrades, and security remediation delivered alongside operations." },
        ],
        offerings: [
          { title: "Operational support", body: "Monitoring, alerting, incident response, and defined resolution targets tiered to business criticality." },
          { title: "Application engineering", body: "Source-code patching, dependency upgrades, security findings remediation, and bug fixes." },
          { title: "Release discipline", body: "Automated regression testing and QA gates that keep production stable as the application evolves." },
          { title: "Enhancement delivery", body: "Small features and improvements delivered alongside support, without a separate project cycle." },
        ],
        outcomes: [
          "Coverage without permanent headcount",
          "Fewer recurring incidents and faster resolution",
          "Applications that stay supported and secure",
        ],
      },
    ],
  },
  {
    slug: "cloud",
    title: "Cloud",
    short: "Cloud",
    headline: "Your cloud environment should work as hard as your business.",
    tagline: "Cloud with confidence.",
    summary: "Hybrid and multi-cloud strategy, migration, resilience, and 24x7 managed operations.",
    intro: [
      "Cloud made you faster. Now cloud complexity is slowing you down. Workloads spread, costs climb, and security gaps multiply — what started as a migration becomes an operational burden.",
      "Inline Systems designs, migrates, and manages hybrid and multi-cloud environments across Azure, AWS, and private infrastructure, with security embedded at every layer and a platform-agnostic view of where each workload belongs.",
    ],
    pressure: {
      title: "Lift-and-shift is the fastest way in and the most expensive way to stay.",
      body: "Workloads that ran well on owned hardware often arrive in public cloud over-provisioned and metered by the hour. Some belong there once they are right-sized. Others don't. We tell you which is which before the invoice does.",
    },
    approach: [
      {
        title: "Place every workload deliberately",
        body: "A candid assessment of application portfolio, spend, and dependencies — then a platform decision per workload, not per vendor.",
      },
      {
        title: "Migrate with a defined path",
        body: "Sequenced, dependency-aware migration waves with modernization where it changes the economics.",
      },
      {
        title: "Operate as one estate",
        body: "24x7 management across Azure, AWS, hybrid, and customer-owned infrastructure under one accountable team.",
      },
    ],
    stats: [
      { value: "27%", label: "of cloud spend is wasted on idle resources and over-provisioning", source: "Flexera, State of the Cloud Report, 2025" },
      { value: "89%", label: "of enterprises run hybrid or multi-cloud environments", source: "Flexera, State of the Cloud Report, 2025" },
      { value: "20–40%", label: "infrastructure cost reduction from migration paired with modernization", source: "McKinsey, 2026" },
    ],
    faqs: [
      {
        question: "Which cloud platforms does Inline Systems support?",
        answer:
          "Inline Systems designs and manages environments across Microsoft Azure, AWS, Google Cloud, IBM Cloud, and private or customer-owned infrastructure. The assessment is platform-agnostic: recommendations follow workload requirements rather than a vendor default.",
      },
      {
        question: "How long does a cloud migration take?",
        answer:
          "A targeted workload migration can complete in weeks. An enterprise-wide program involving hundreds of applications often spans 12 to 18 months. The roadmap is sequenced around dependencies and business windows, not a generic schedule.",
      },
      {
        question: "Is the cloud secure?",
        answer:
          "A well-architected cloud environment can be more secure than legacy infrastructure. Risks usually come from poor configuration and unmanaged access. Inline Systems embeds identity, monitoring, and compliance controls before go-live.",
      },
      {
        question: "Can our team manage the environment after migration?",
        answer:
          "Yes. Inline Systems can migrate and hand over with documentation and enablement, or stay on for co-management and full management across cloud, network, security, and applications.",
      },
    ],
    partners: ["AWS", "Microsoft", "HPE", "Nutanix", "Dell", "NetApp"],
    icon: Cloud,
    solutions: [
      {
        slug: "cloud-strategy",
        title: "Cloud Strategy",
        tagline: "The right cloud strategy is the one that fits your workloads.",
        summary: "Workload placement, cost modeling, and a sequenced roadmap before the first workload moves.",
        intro:
          "Cloud used to be a destination. Now it is a set of trade-offs. Inline Systems builds a strategy around workload requirements, realistic cost, and the operating model you can sustain — then stays to execute it.",
        pressures: [
          "Lift-and-shift migrations cost more than the environments they replaced.",
          "Hybrid and multi-cloud estates spread control across providers that don't coordinate.",
          "Platform commitments get made before cost and ROI are understood.",
        ],
        approach: [
          { title: "Assess honestly", body: "Current environment, application dependencies, spend, and skills — with no platform agenda." },
          { title: "Model the economics", body: "Current-state versus realistic future-state cost, including the operational changes required to realise it." },
          { title: "Sequence the roadmap", body: "Workload placement decisions, migration waves, and decision points tied to business outcomes." },
        ],
        offerings: [
          { title: "Cloud strategy & advisory", body: "A multi-cloud roadmap that brings AWS, Azure, and private infrastructure into one coherent plan." },
          { title: "Cost, ROI & workload placement", body: "A like-for-like comparison of platforms, operating models, and realistic run cost before commitment." },
          { title: "Migration assessment & wave planning", body: "A dependency-aware, sequenced plan before budget is committed or workloads move." },
          { title: "Cloud operating model", body: "Roles, guardrails, FinOps practice, and service ownership designed for the environment you choose." },
        ],
        outcomes: [
          "No platform decision made on assumptions",
          "A cost model leadership can defend",
          "A migration sequence the team can execute",
        ],
      },
      {
        slug: "cloud-migration-modernization",
        title: "Cloud Migration & Modernization",
        tagline: "Move fast. Land right.",
        summary: "Dependency-aware migration and modernization that improves cost and performance after landing.",
        intro:
          "Migrating to the cloud is the easy part. Migrating so it costs less and runs better is where Inline Systems adds value — sequencing workloads and changing what needs to change before the invoice arrives.",
        pressures: [
          "Vendor licensing changes are forcing virtualization replatforming on someone else's timeline.",
          "Earlier lift-and-shift migrations now cost more than the on-premises estate.",
          "Migrations stall because dependencies and business windows were never mapped.",
        ],
        approach: [
          { title: "Map the dependencies", body: "Application, data, identity, and network dependencies translated into safe migration waves." },
          { title: "Modernize where it pays", body: "Right-size, replatform, and automate the workloads whose economics change with modernization." },
          { title: "Cut over without drama", body: "Tested runbooks, rollback plans, and business-window cutovers executed with your team." },
        ],
        offerings: [
          { title: "Cloud migration", body: "Isolated workloads through full environments, including VMware-to-cloud and data-center-to-cloud paths." },
          { title: "Cloud modernization", body: "Replatforming and refactoring that adapts workloads to the target environment instead of relocating them as-is." },
          { title: "VMware exit planning", body: "A structured path off Broadcom-era licensing to a platform that fits cost and performance requirements." },
          { title: "Migration factory", body: "Repeatable patterns, automation, and governance that make each successive wave faster than the last." },
        ],
        outcomes: [
          "Lower run cost after migration, not just during",
          "Fewer stalled or reworked workloads",
          "A predictable path for the remaining portfolio",
        ],
      },
      {
        slug: "business-continuity-disaster-recovery",
        title: "Business Continuity & Disaster Recovery",
        tagline: "Plan for resilience. Rehearse the recovery.",
        summary: "Managed backup, DRaaS, and tested runbooks for recovery from outages and ransomware.",
        intro:
          "Resilience takes more than backup. It requires a tested recovery procedure, a clean path back from ransomware, and a continuity plan around the technology. Inline Systems turns recovery into a procedure rather than an improvisation.",
        pressures: [
          "Restoring from backup alone can take days or weeks at current data volumes.",
          "Ransomware variants target the backups recovery depends on.",
          "DR plans exist on paper but have never been tested under realistic conditions.",
        ],
        approach: [
          { title: "Set recovery objectives", body: "Define RTO and RPO per application, then design to them rather than to a generic tier." },
          { title: "Engineer the protection", body: "Immutable backup, replication, and DR environments that account for ransomware, not just hardware failure." },
          { title: "Test the runbook", body: "Scheduled recovery exercises that prove the plan works and expose the gaps before an incident does." },
        ],
        offerings: [
          { title: "Managed cloud backup", body: "Local and cloud backup with immutable copies and coverage that extends to Microsoft 365 and SaaS." },
          { title: "Disaster Recovery as a Service", body: "Fully managed recovery environments, replication, and testing aligned to your restoration requirements." },
          { title: "Ransomware recovery", body: "Snapshot-based rollback that stands up a clean environment while preserving the compromised one for forensics." },
          { title: "Business continuity advisory", body: "Risk assessment, recovery objectives, dependencies, and response planning across functions." },
        ],
        outcomes: [
          "Recovery measured in hours, not days",
          "Evidence of recoverability for auditors and insurers",
          "A tested plan instead of an untested document",
        ],
      },
      {
        slug: "managed-cloud-services",
        title: "Managed Cloud Services",
        tagline: "Your cloud. Our team. Always on.",
        summary: "24x7 cloud operations, FinOps, and AI-assisted event correlation across every environment.",
        intro:
          "Cloud is easier to buy than to run. Inline Systems operates Azure, AWS, hybrid, and customer-owned environments around the clock, with proactive monitoring, cost governance, and one accountable team across providers.",
        pressures: [
          "Hyperscaler support can be difficult to reach without premium contracts.",
          "Multi-cloud estates require coordination across providers that don't coordinate with each other.",
          "Cost drift goes unnoticed until finance asks about the bill.",
        ],
        approach: [
          { title: "One accountable team", body: "A single service delivery model across Azure, AWS, hybrid, and owned infrastructure." },
          { title: "Correlate the noise", body: "AI-assisted event correlation that collapses alert storms into their root cause." },
          { title: "Govern the cost", body: "Continuous FinOps practice that keeps spend aligned with usage and business value." },
        ],
        offerings: [
          { title: "Managed Azure", body: "One accountable partner for the environment and consumption, backed by Microsoft Cloud Solution Provider Tier 1 status." },
          { title: "Managed AWS", body: "Operate, monitor, and optimize AWS as an extension of your team, with right-sizing built into the service." },
          { title: "Hybrid & multi-cloud", body: "Azure, AWS, and managed VMware treated as one coordinated estate with consistent controls." },
          { title: "FinOps & optimization", body: "Usage reporting, commitment planning, and waste reduction tied to a monthly cost review." },
        ],
        outcomes: [
          "Higher availability with fewer escalations",
          "Cloud spend that stays explainable",
          "One team accountable across providers",
        ],
      },
    ],
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    short: "Cybersecurity",
    headline: "Security at every stage. Confidence at every level.",
    tagline: "Adapt your defenses for an AI world.",
    summary: "Strategy, assessment, detection, response, and governance across one security lifecycle.",
    intro: [
      "Attackers are using the same AI tools your organization is evaluating. Ransomware variants outpace legacy defenses, regulators keep raising the bar, and security teams are asked to do more with less.",
      "Inline Systems delivers a cybersecurity framework aligned to NIST, ISO, and CIS across four interconnected pillars — prevent, detect, respond, and assure — with the option of full management or co-management.",
    ],
    pressure: {
      title: "You can't AI your way out of a weak foundation.",
      body: "If the data is wrong, AI propagates it faster. If access controls are loose, AI exposes the gap at machine speed. Security has to be designed into the environment, not added as another layer of tools.",
    },
    approach: [
      {
        title: "Prevent with design",
        body: "Identity, architecture, and policy controls that reduce exposure before a tool is deployed.",
      },
      {
        title: "Detect with context",
        body: "24x7 monitoring across endpoint, network, identity, cloud, and email, with analysts who know your environment.",
      },
      {
        title: "Respond and recover",
        body: "Retainers, containment, forensics, and tested recovery that limit downtime and preserve evidence.",
      },
      {
        title: "Assure the program",
        body: "Governance, risk, compliance, and virtual CISO leadership that make security investment defensible.",
      },
    ],
    stats: [
      { value: "44%", label: "of breaches now involve ransomware", source: "Verizon DBIR, 2025" },
      { value: "88%", label: "experienced a security setback due to a skills gap", source: "ISC2, 2025" },
      { value: "$1.9M", label: "lower breach cost for organizations using AI-enabled defense", source: "IBM, 2025" },
    ],
    faqs: [
      {
        question: "What does the Inline Systems security framework cover?",
        answer:
          "Four connected pillars: prevent, detect, respond, and assure. They map to strategy and assessment, vulnerability management, managed detection and response, incident recovery, and governance, risk, and compliance.",
      },
      {
        question: "Can we use Inline Systems for only part of the lifecycle?",
        answer:
          "Yes. Many clients start with an assessment or a single managed detection engagement, then expand as the program matures. Each service is designed to work on its own as well as together.",
      },
      {
        question: "How quickly can a SOC engagement start?",
        answer:
          "Onboarding typically begins with environment discovery and log source integration, then moves into tuning before go-live. Timing depends on the number of sources and the coverage model you select.",
      },
      {
        question: "Does Inline Systems support compliance frameworks?",
        answer:
          "Yes — including NIST CSF, ISO 27001, PCI DSS, HIPAA, SOC 2, CMMC, FedRAMP, and the NIST AI Risk Management Framework, along with cyber-insurance readiness evidence.",
      },
    ],
    partners: ["Palo Alto Networks", "Cisco", "Fortinet", "Check Point", "Microsoft", "Zscaler"],
    icon: Shield,
    solutions: [
      {
        slug: "security-strategy-assessment",
        title: "Security Strategy & Assessment",
        tagline: "Know where you stand. Strengthen your defenses.",
        summary: "Assessments and advisory that turn a collection of security tools into a coherent program.",
        intro:
          "Most organizations have point tools, controls, and policies. What is often missing is clarity on where the program stands and how it aligns to the business. Inline Systems provides that structured view.",
        pressures: [
          "Identity and access management has fragmented across cloud, SaaS, and remote work.",
          "Zero Trust is accepted in principle but unevenly implemented in practice.",
          "AI adoption is outpacing the policies and controls meant to support it.",
        ],
        approach: [
          { title: "Identify", body: "Map the current program against business goals, regulatory obligations, and the threat landscape." },
          { title: "Develop", body: "Build a strategy tied to risk priorities and compliance requirements, with an executable sequence." },
          { title: "Apply and mature", body: "Deploy controls aligned to recognized frameworks, then establish the review cycle that moves the program forward." },
        ],
        offerings: [
          { title: "Security program & governance assessment", body: "Structured analysis and recommendations across confidentiality, integrity, and availability." },
          { title: "Policy review and authoring", body: "An audit-ready policy library aligned to business drivers and regulatory obligations." },
          { title: "Zero Trust services", body: "A pragmatic assessment and multi-year roadmap toward a never-trust, always-verify architecture." },
          { title: "Social engineering simulation", body: "Realistic exercises that test people, process, and reporting before an attacker does." },
        ],
        outcomes: [
          "A clear picture of real exposure",
          "A roadmap leadership can fund",
          "Controls tied to the frameworks you are measured against",
        ],
      },
      {
        slug: "threat-vulnerability-management",
        title: "Threat & Vulnerability Management",
        tagline: "Close gaps before attackers find them.",
        summary: "Continuous discovery, expert validation, and prioritized remediation across the estate.",
        intro:
          "Tens of thousands of CVEs are published every year, cloud environments drift, and attackers automate reconnaissance. Scanning alone is not a program. Inline Systems finds, validates, and drives remediation.",
        pressures: [
          "The lag between disclosure and exploitation keeps shrinking.",
          "Internal teams can only tackle the most urgent findings, leaving the rest to accumulate.",
          "AI tools introduce new attack surfaces that traditional scanning does not cover.",
        ],
        approach: [
          { title: "Discover continuously", body: "Scanning across networks, endpoints, cloud, and applications to surface what has changed." },
          { title: "Validate with experts", body: "Senior consultants and ethical hackers separate real risk from scanner noise." },
          { title: "Drive remediation", body: "A prioritized, business-aligned plan with patch management and program-level reporting." },
        ],
        offerings: [
          { title: "Vulnerability management", body: "Continuous scanning, expert validation, and remediation tracking across the environment." },
          { title: "Cloud security assessment", body: "Manual and automated evaluation of AWS, Azure, and GCP configurations and identity exposure." },
          { title: "Network vulnerability assessment", body: "Evaluation across on-premises, hybrid, and cloud-connected networks." },
          { title: "AI adversarial testing", body: "Adversarial simulation for AI systems, including model and data pathways." },
        ],
        outcomes: [
          "A program that gets stronger year over year",
          "Remediation effort focused on real risk",
          "Evidence for audit and cyber-insurance review",
        ],
      },
      {
        slug: "managed-detection-response",
        title: "Managed Detection & Response",
        tagline: "A fully staffed SOC at your service.",
        summary: "24x7 detection and response across endpoint, network, identity, cloud, and email.",
        intro:
          "Most organizations cannot staff a 24x7 security operations center. Threats don't keep business hours. Inline Systems combines SIEM, EDR, and XDR with senior analysts who provide the context automation lacks.",
        pressures: [
          "Ransomware lands at 2 a.m. on a Saturday, not during a shift.",
          "Alert volume exceeds the team's capacity to investigate.",
          "Tooling generates data without producing a decision.",
        ],
        approach: [
          { title: "Monitor continuously", body: "Coverage across endpoints, network, identity, cloud workloads, and email, tuned to your environment." },
          { title: "Combine AI and analysts", body: "Automation handles investigation volume; senior analysts apply the context tools cannot." },
          { title: "Respond actively", body: "Endpoint isolation, account containment, and coordinated next steps with your team." },
        ],
        offerings: [
          { title: "SOC managed detection & response", body: "24x7 monitoring with SIEM, EDR, and XDR across hybrid environments." },
          { title: "Managed email & collaboration protection", body: "Phishing, business email compromise, and malware filtering with response built in." },
          { title: "Identity threat detection", body: "Monitoring for credential misuse, impossible travel, and privilege escalation across cloud and SaaS." },
          { title: "Continuous tuning", body: "Detection logic refined against your environment to suppress recurring noise and raise signal quality." },
        ],
        outcomes: [
          "Coverage through nights, weekends, and holidays",
          "Faster containment of real threats",
          "A SOC that learns your environment over time",
        ],
      },
      {
        slug: "incident-response-recovery",
        title: "Incident Response & Recovery",
        tagline: "It's not if. It's when.",
        summary: "Retainers, forensics, immutable backup, and DRaaS to contain damage and restore operations.",
        intro:
          "Modern ransomware encrypts, exfiltrates, and propagates in hours, and it targets the backups recovery depends on. Inline Systems treats incident response and recovery as connected disciplines.",
        pressures: [
          "Incident response is often improvised in the middle of a crisis.",
          "Backup strategies have not kept pace with ransomware techniques.",
          "Cyber-insurance carriers now require evidence of tested recovery.",
        ],
        approach: [
          { title: "Prepare the retainer", body: "Guaranteed access to senior incident response expertise before an incident occurs." },
          { title: "Contain and investigate", body: "Triage, forensics, and active containment through managed EDR and XDR." },
          { title: "Restore with confidence", body: "Immutable backup and tested DRaaS recovery that brings operations back on a known timeline." },
        ],
        offerings: [
          { title: "Incident response retainer", body: "Contract-based access to senior experts for triage, investigation, containment, and recovery." },
          { title: "Managed cloud backup", body: "Immutable local and cloud copies with retention management, including Microsoft 365 and SaaS." },
          { title: "Disaster Recovery as a Service", body: "Fully managed recovery environments, replication, and testing aligned to restoration requirements." },
          { title: "Tabletop exercises", body: "Facilitated scenarios — ransomware, BEC, third-party breach, AI incidents — that test the plan." },
        ],
        outcomes: [
          "Shorter containment and recovery windows",
          "Recovery evidence insurers and regulators accept",
          "A plan the organization has actually rehearsed",
        ],
      },
      {
        slug: "governance-risk-compliance",
        title: "Governance, Risk & Compliance",
        tagline: "Manage risk deliberately, consistently, accountably.",
        summary: "Virtual CISO leadership, AI risk assessment, compliance evaluation, and board reporting.",
        intro:
          "Boards want clear answers on cyber-risk. Carriers want evidence of governance. Customers demand SOC 2. Inline Systems provides the layer between executive ambition and operational security work.",
        pressures: [
          "Each new regulation adds documentation and oversight to an already stretched program.",
          "A full-time CISO is out of budget for many organizations.",
          "AI adoption is creating risk that no existing policy covers.",
        ],
        approach: [
          { title: "Translate risk", body: "Turn technical exposure into business language leadership can act on." },
          { title: "Align to standards", body: "Assess against NIST CSF, ISO 27001, PCI DSS, HIPAA, SOC 2, CMMC, and the NIST AI RMF." },
          { title: "Operate the program", body: "Policy, oversight, tabletop exercises, and review cycles that keep governance current." },
        ],
        offerings: [
          { title: "Virtual CISO", body: "Executive-level security leadership on a fractional basis, including board reporting and program governance." },
          { title: "AI risk assessment", body: "Evaluation of how LLMs, agents, and AI-integrated applications fit your governance and compliance posture." },
          { title: "Compliance risk assessment", body: "A structured review of obligations across PCI DSS, HIPAA, SOC 2, GDPR, and industry frameworks." },
          { title: "Incident response tabletop", body: "Facilitated exercises that stress-test policy, escalation, and decision-making before an incident." },
        ],
        outcomes: [
          "A board-ready view of cyber-risk",
          "Audit and carrier evidence that holds up",
          "Governance that keeps pace with AI adoption",
        ],
      },
    ],
  },
  {
    slug: "digital-workplace",
    title: "Digital Workplace",
    short: "Digital Workplace",
    headline: "Work smarter. Connect anywhere.",
    tagline: "One connected digital workplace for employees and customers.",
    summary: "UCaaS, CCaaS, and communication strategy on Microsoft and Cisco platforms.",
    intro: [
      "Most digital workplaces were built in a hurry, with tools stitched together to keep people connected. The result is fragmented platforms, aging voice infrastructure, disconnected customer and employee experiences, and growing compliance gaps.",
      "Inline Systems pairs Microsoft and Cisco platform expertise with carrier-grade SIP connectivity, so availability, site survivability, emergency calling compliance, and dial plan flexibility are designed rather than assumed.",
    ],
    pressure: {
      title: "Fragmentation is costing you more than you think.",
      body: "Rising platform spend, IT cycles consumed by integration and patching, and an employee experience that erodes engagement. Inline Systems replaces accumulation with architecture.",
    },
    approach: [
      {
        title: "Assess the environment",
        body: "Map communications, collaboration, and contact center platforms against how work and service actually happen.",
      },
      {
        title: "Design the architecture",
        body: "A secure, scalable communications plan with cutover sequencing, number porting, emergency calling, and enablement.",
      },
      {
        title: "Deliver and manage",
        body: "Implementation on enterprise platforms, backed by 24x7 management and a co-management portal.",
      },
    ],
    stats: [
      { value: "24x7", label: "management and support coverage", source: "Inline Systems" },
      { value: "128", label: "minutes lost per employee, per week in low-maturity workplaces", source: "Digital Employee Experience" },
      { value: "2x", label: "greater likelihood to exceed revenue goals when prioritizing employee-centric tech", source: "Unisys Digital Workplace Insights, 2025" },
    ],
    faqs: [
      {
        question: "Which platforms does Inline Systems support?",
        answer:
          "Microsoft Teams Voice, Webex Calling, and Webex Contact Center, with SIP connectivity designed around your existing carrier and number estate. We select the platform that fits the environment rather than defaulting to one vendor.",
      },
      {
        question: "How is PSTN connectivity handled?",
        answer:
          "SIP trunking and Session Border Controller architecture are designed around availability, site survivability, and carrier requirements — whether you keep an existing provider or consolidate.",
      },
      {
        question: "Can we keep our existing numbers and emergency calling compliance?",
        answer:
          "Yes. Number porting strategy, compliant emergency calling design, and site survivability are part of migration planning rather than an afterthought.",
      },
    ],
    partners: ["Microsoft", "Cisco"],
    icon: Headphones,
    solutions: [
      {
        slug: "digital-workplace-strategy",
        title: "Digital Workplace Strategy",
        tagline: "Build the foundation for hybrid work and modern communications.",
        summary: "Discovery, gap analysis, migration planning, and a business case for communications modernization.",
        intro:
          "Without an intentionally designed digital workplace, you face rising platform spend, IT cycles devoted to integration, and an employee experience that works against retention. Inline Systems replaces reactive procurement with a sequenced plan.",
        pressures: [
          "Platform overlap drives cost without improving the experience.",
          "Internal communications and contact center systems don't converge.",
          "Regulated environments inherit compliance risk from a patchwork of tools.",
        ],
        approach: [
          { title: "Discovery workshop", body: "Map communications, collaboration, and contact center against business and employee needs." },
          { title: "Gap analysis", body: "Identify duplication, risk, and missing capability, then prioritize what to fix first." },
          { title: "Roadmap and business case", body: "A migration sequence, cost model, and executive-ready case for change." },
        ],
        offerings: [
          { title: "Digital workplace discovery", body: "Structured discovery producing a gap analysis, prioritized roadmap, and executive business case." },
          { title: "UCaaS migration planning", body: "Site-by-site cutover, dial plan design, number porting, compliant emergency calling, and end-user enablement." },
          { title: "CCaaS deployment services", body: "IVR and call flow design, CRM integration, omnichannel routing, and workforce optimization." },
          { title: "CX AI advisory", body: "A validated readiness score and a practical plan for AI in customer experience." },
        ],
        outcomes: [
          "A communications plan tied to business outcomes",
          "Fewer platforms and lower run cost",
          "A migration the organization can absorb",
        ],
      },
      {
        slug: "ucaas",
        title: "Unified Communications as a Service",
        tagline: "Equip your people to do their best work from anywhere.",
        summary: "Managed Microsoft Teams Voice and Webex Calling with carrier-grade SIP connectivity built in.",
        intro:
          "The on-premises PBX wasn't designed for hybrid work, mobile workforces, or regulatory change. Inline Systems delivers managed UCaaS on Teams Voice and Webex Calling, paired with carrier-grade SIP infrastructure and emergency calling design.",
        pressures: [
          "Remote and mobile staff need their business number on every device.",
          "Platform deployments arrive without dial plan, carrier, or emergency calling design.",
          "Voice expertise is scarce and difficult to retain in-house.",
        ],
        approach: [
          { title: "Design the dial plan", body: "Number strategy, call routing, emergency calling, and site survivability designed around the organization." },
          { title: "Implement with the carrier layer", body: "Platform configuration plus SIP connectivity through your carrier or ours." },
          { title: "Manage and co-manage", body: "24x7 management with a self-service portal providing visibility and control." },
        ],
        offerings: [
          { title: "Managed voice solutions", body: "Full management or co-management of Microsoft Teams Voice and Webex Calling." },
          { title: "Self-service portal", body: "Calling analytics, number management, and disaster recovery controls in one place." },
          { title: "Enterprise voice engineering", body: "PBX, Webex Calling, and uniform deployments across distributed sites, delivered by certified engineers." },
          { title: "Calling plan & SIP trunking", body: "PSTN connectivity into Teams or Webex, or into existing investments, through designed SIP connectivity." },
        ],
        outcomes: [
          "One number across every device",
          "Compliant emergency calling and site survivability",
          "Lower cost with less operational overhead",
        ],
      },
      {
        slug: "ccaas",
        title: "Contact Center as a Service",
        tagline: "Close the gap between customers and the people who serve them.",
        summary: "Managed CCaaS with workforce optimization and AI-powered customer engagement.",
        intro:
          "Most contact centers were built for another time: voice-first platforms, agents disconnected from the rest of the business, and reporting that arrives too late to act on. Inline Systems delivers modern omnichannel CCaaS with the workforce tools around it.",
        pressures: [
          "Customers expect digital channels the platform cannot support.",
          "Agent coaching and forecasting run on spreadsheets.",
          "Contact center AI is being evaluated without a path to production.",
        ],
        approach: [
          { title: "Select the platform", body: "Webex Contact Center for enterprise scale and AI, or a right-sized hosted platform for mid-market economics." },
          { title: "Integrate the business", body: "CRM, UCaaS, workforce optimization, and reporting connected into one operating environment." },
          { title: "Automate with care", body: "Agentic AI for complex, multi-turn conversations, with human escalation and quality oversight." },
        ],
        offerings: [
          { title: "Webex Contact Center", body: "Enterprise voice on carrier-grade SIP, native AI for virtual agents and routing, and real-time analytics." },
          { title: "Hosted contact center", body: "A hosted, managed platform delivering advanced call control and omnichannel engagement at lower cost." },
          { title: "AI-enabled engagement", body: "Agentic AI handling context across channels, with transcription, sentiment, and predictive CSAT." },
          { title: "Workforce optimization", body: "Quality monitoring, coaching, scheduling, forecasting, and intraday management." },
        ],
        outcomes: [
          "Faster resolution across voice and digital channels",
          "Better agent retention with modern tooling",
          "AI in production, not perpetually in pilot",
        ],
      },
    ],
  },
  {
    slug: "network-infrastructure",
    title: "Network & Infrastructure",
    short: "Network & Infrastructure",
    headline: "Strengthen the core that carries everything.",
    tagline: "Build for what's next.",
    summary: "Modern compute, connectivity, and hybrid infrastructure engineered for AI and multi-site operations.",
    intro: [
      "Three pressures are converging: production AI demands compute, network, and storage most environments cannot deliver; hybrid operations require infrastructure that flexes between owned hardware and cloud; and cyberthreats keep expanding the attack surface.",
      "Inline Systems modernizes compute, storage, networking, and data center infrastructure as one lifecycle — designed, deployed, and operated by the same accountable team.",
    ],
    pressure: {
      title: "Your infrastructure wasn't built for this.",
      body: "Legacy estates were architected for a different workload profile and a different threat model. The business is now running on a foundation it has already outgrown.",
    },
    approach: [
      {
        title: "Assess the core",
        body: "Compute, storage, network, power, and lifecycle position against current and near-term workload demand.",
      },
      {
        title: "Modernise selectively",
        body: "Keep what performs, replace what doesn't, and move what belongs elsewhere — with a business case per layer.",
      },
      {
        title: "Operate as one",
        body: "Monitoring, patching, lifecycle management, and 24x7 support across owned, colocated, and cloud environments.",
      },
    ],
    stats: [
      { value: "Multi-site", label: "staging, deployment, and lifecycle management", source: "Inline Systems" },
      { value: "24x7", label: "monitoring and support across the estate", source: "Inline Systems" },
      { value: "Vendor-agnostic", label: "compute, storage, network, and data center design", source: "Inline Systems" },
    ],
    faqs: [
      {
        question: "Can we modernize without replacing everything?",
        answer:
          "Yes. Most environments need selective modernization: refresh the layers constraining performance, keep what still earns its place, and move specific workloads to cloud or as-a-service models.",
      },
      {
        question: "What does Network as a Service include?",
        answer:
          "Design, deployment, and 24x7 management of the network on your equipment or ours, with a predictable monthly cost and hardware refresh included.",
      },
      {
        question: "Does Inline Systems provide staging and integration?",
        answer:
          "Yes. Our Integration Center sources, configures, tests, and stages equipment before it reaches the site, reducing on-site time and deployment risk.",
      },
    ],
    partners: ["Cisco", "HPE", "Aruba", "Fortinet", "Nutanix", "Dell", "NetApp"],
    icon: Server,
    solutions: [
      {
        slug: "infrastructure-modernization",
        title: "Infrastructure Modernization",
        tagline: "Modernise what works. Replace what doesn't.",
        summary: "AI-ready compute, storage, and data center design with hybrid flexibility built in.",
        intro:
          "Production AI and hybrid operations demand more than legacy estates can deliver. Inline Systems modernizes compute, storage, and data center foundations so they are ready for today's workloads and the AI demands around the corner.",
        pressures: [
          "GPU density, power, and cooling requirements exceed the current data center design.",
          "Storage and network throughput constrain application performance.",
          "Refresh cycles are being deferred until they become incidents.",
        ],
        approach: [
          { title: "Establish the target", body: "Workload profiles, AI demand, resilience requirements, and a data center strategy for retain, replace, or colocate." },
          { title: "Design the stack", body: "Compute, storage, fabric, power, and management engineered as one system with headroom to grow." },
          { title: "Deploy and operate", body: "Staged integration, migration, and lifecycle operations handled by the delivery team." },
        ],
        offerings: [
          { title: "AI-ready infrastructure", body: "GPU-capable compute, high-throughput networking, and storage sized to take AI from pilot to production." },
          { title: "Hybrid infrastructure", body: "One environment that flexes between owned hardware and cloud, with consistent controls." },
          { title: "Infrastructure as a Service", body: "Enterprise infrastructure consumed as a managed service with predictable fixed-rate cost." },
          { title: "Data center modernization", body: "Consolidation, refresh, and migration executed without disrupting running workloads." },
        ],
        outcomes: [
          "A foundation ready for AI production workloads",
          "Predictable refresh and operating cost",
          "Resilience that meets regulatory expectations",
        ],
      },
      {
        slug: "enterprise-networking",
        title: "Enterprise Networking",
        tagline: "Secure, modern connectivity — designed, deployed, and operated by one team.",
        summary: "Campus, branch, data center, and wireless networking with automation-driven rollouts.",
        intro:
          "Enterprise networks must grow with the business, but traditional deployment can't keep up. Multi-site rollouts stretch into years, hardware ages before installation, and support is stitched across vendors. Inline Systems designs, deploys, and runs the network as one system.",
        pressures: [
          "Site rollouts take months because every configuration is bespoke.",
          "Hardware and licenses age while projects wait for approval.",
          "Separate installers, vendors, and support teams create accountability gaps.",
        ],
        approach: [
          { title: "Template the design", body: "Standardized site types and automated configuration that turn thousands of devices into repeatable patterns." },
          { title: "Stage before shipping", body: "Equipment configured, tested, and staged at our Integration Center before it reaches site." },
          { title: "Run it as a service", body: "Monitoring, management, and lifecycle handled by the engineers who designed it." },
        ],
        offerings: [
          { title: "Network assessment", body: "Evaluation of the current environment, gaps, and the path to a modern, secure network." },
          { title: "Network as a Service", body: "Design, deployment, and 24x7 management on your equipment or ours, with refresh included." },
          { title: "Managed wireless transport", body: "5G, LTE, satellite, or broadband for primary, backup, or rapid deployment use cases." },
          { title: "Integration Center", body: "Sourcing, configuration, testing, and staging that reduce on-site time and disruption." },
        ],
        outcomes: [
          "New sites online in weeks, not quarters",
          "Consistent configuration across the estate",
          "One team accountable for design through operations",
        ],
      },
      {
        slug: "secure-connectivity",
        title: "Secure Connectivity",
        tagline: "Protection without the perimeter.",
        summary: "SD-WAN, SASE, SSE, and managed security delivered as one system across every site and user.",
        intro:
          "Work left the perimeter. People, applications, and data now operate everywhere — and backhauling it all for inspection adds latency and cost. Inline Systems builds connectivity and security as one managed capability.",
        pressures: [
          "Security is bolted onto a flat network one product at a time.",
          "Branch traffic is backhauled to a data center for inspection it no longer needs.",
          "Remote users bypass controls that only protect the office.",
        ],
        approach: [
          { title: "Map the flows", body: "Traffic, application, and user flows assessed against compliance requirements and performance needs." },
          { title: "Design as one system", body: "SD-WAN, SASE, Zero Trust, and managed firewall architecture enforced close to the user and workload." },
          { title: "Deploy and manage", body: "Automation-driven rollout with 24x7 management and one predictable subscription." },
        ],
        offerings: [
          { title: "Managed SD-WAN", body: "Application-aware connectivity with intelligent path selection, centralized policy, and full visibility." },
          { title: "SASE & SSE", body: "Secure access service edge architecture that protects users, branches, and cloud applications consistently." },
          { title: "Managed firewall", body: "Firewall, switching, wireless, and SD-WAN consolidated on one platform, managed 24x7 by Inline Systems." },
          { title: "Zero Trust connectivity", body: "Identity-aware access that removes implicit trust from the network without adding user friction." },
        ],
        outcomes: [
          "Consistent policy across sites, cloud, and remote users",
          "Lower latency with less infrastructure to manage",
          "One subscription and one accountable partner",
        ],
      },
    ],
  },
];

export function getCapability(slug: string): Capability | undefined {
  return capabilities.find((capability) => capability.slug === slug);
}

export function getSolution(category: string, solutionSlug: string) {
  const capability = getCapability(category);
  if (!capability) return undefined;
  const solution = capability.solutions.find((item) => item.slug === solutionSlug);
  if (!solution) return undefined;
  return { capability, solution };
}

export function solutionHref(category: string, solution: string) {
  return `/what-we-do/${category}/${solution}/`;
}
