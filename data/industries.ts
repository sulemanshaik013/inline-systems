import type { LucideIcon } from "lucide-react";
import { Banknote, Factory, GraduationCap, HeartPulse, Landmark, ShoppingBag } from "lucide-react";

export type Industry = {
  slug: string;
  title: string;
  eyebrow: string;
  headline: string;
  tagline: string;
  summary: string;
  intro: string[];
  priorities: { title: string; body: string }[];
  focus: { title: string; body: string; capability: string }[];
  stats?: { value: string; label: string }[];
  storySlug?: string;
  icon: LucideIcon;
};

export const industries: Industry[] = [
  {
    slug: "financial-services",
    title: "Financial Services",
    eyebrow: "Banks, credit unions, insurers, capital markets",
    headline: "Protect the core. Reshape what's possible.",
    tagline: "Move faster without taking on more risk.",
    summary:
      "Technology foundations for institutions playing offense and defense at the same time — innovation without compliance exposure.",
    intro: [
      "Every financial services leader is striving for the same balance. The moves that power growth and innovation — new products, AI models, digital channels — also introduce operational complexity and regulatory risk.",
      "Inline Systems partners with banks, credit unions, insurers, and capital markets firms, bringing senior engineering depth and a vendor-agnostic ecosystem to help you move faster and stay resilient.",
    ],
    priorities: [
      {
        title: "Complete AI lifecycle",
        body: "Strategy, advisory, deployment, scaling, and 24x7 operations — with governance that satisfies examiners.",
      },
      {
        title: "Infrastructure mastery",
        body: "Enterprise infrastructure experience applied to compute, network, and storage for AI.",
      },
      {
        title: "Security by design",
        body: "AI-specific security controls from day one, including identity, data protection, and model oversight.",
      },
      {
        title: "Built for regulated delivery",
        body: "AI, data, and infrastructure work sequenced around examiner expectations and auditable controls.",
      },
    ],
    focus: [
      {
        title: "AI & Data",
        body: "Most institutions have pilots; few have a repeatable, auditable path to production. We prioritize use cases and build the operating model regulated environments require.",
        capability: "ai-and-data",
      },
      {
        title: "Applications",
        body: "Years of business logic sit inside lending, payments, and claims platforms. We modernize, replatform, or extend them without disrupting daily operations.",
        capability: "applications",
      },
      {
        title: "Cloud",
        body: "Dependence on a single hyperscaler is a risk regulators scrutinize. We weigh public, private, hybrid, and colocation options to reduce dependency.",
        capability: "cloud",
      },
      {
        title: "Cybersecurity",
        body: "From strategy and regulatory-aligned governance to 24x7 detection and response, with recovery planned alongside protection.",
        capability: "cybersecurity",
      },
      {
        title: "Digital Workplace",
        body: "Unified communications and contact center integration that reduce friction for employees and customers alike.",
        capability: "digital-workplace",
      },
      {
        title: "Network & Infrastructure",
        body: "AI-ready compute, storage, and network capacity designed around strict resiliency and redundancy requirements.",
        capability: "network-infrastructure",
      },
    ],
    icon: Banknote,
  },
  {
    slug: "government",
    title: "Government",
    eyebrow: "State, local, and public safety agencies",
    headline: "Build a foundation for modern public services.",
    tagline: "Modernization that can't wait — delivered without disruption.",
    summary:
      "Modernize the systems agencies can't afford to disrupt, then operate them with accountable, flexible service models.",
    intro: [
      "Many agencies operate decades-old systems that are difficult to update and costly to maintain, while budgets and staff remain constrained and expectations for service keep rising.",
      "Inline Systems partners with public safety and state and local agencies to modernize critical systems and operate them once live, with certified engineers across all major platforms and procurement models built for public sector requirements.",
    ],
    priorities: [
      {
        title: "Continuity first",
        body: "Modernization sequenced so essential services keep running throughout the transition.",
      },
      {
        title: "Public sector procurement",
        body: "Flexible procurement and service models that fit how government actually buys technology.",
      },
      {
        title: "Compliance-aligned security",
        body: "Programs aligned to FedRAMP, NIST, Zero Trust, and HIPAA, tailored to jurisdictional risk.",
      },
      {
        title: "High-availability communications",
        body: "Voice architecture with site survivability and emergency calling compliance built in for distributed teams.",
      },
    ],
    focus: [
      {
        title: "AI & Data",
        body: "Public sector data is often unstructured and trapped in legacy systems. We prepare data and governance for document processing and citizen-facing use cases.",
        capability: "ai-and-data",
      },
      {
        title: "Applications",
        body: "Unsupported software and manual integrations accumulate debt. We assess portfolios and modernize in phases with continuity as the constraint.",
        capability: "applications",
      },
      {
        title: "Cloud",
        body: "Government workloads carry security tiers and procurement rules. We deliver cloud strategy, migration, and management designed for public sector compliance.",
        capability: "cloud",
      },
      {
        title: "Cybersecurity",
        body: "Programs built for machine-speed attacks, aligned to FedRAMP, NIST, Zero Trust, and HIPAA, backed by a 24x7 SOC.",
        capability: "cybersecurity",
      },
      {
        title: "Digital Workplace",
        body: "Consolidated communications that improve citizen engagement, productivity, and collaboration across front-office and field teams.",
        capability: "digital-workplace",
      },
      {
        title: "Network & Infrastructure",
        body: "Downtime isn't an option. We build and execute modernization strategies for resilient, responsive public services.",
        capability: "network-infrastructure",
      },
    ],
    icon: Landmark,
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    eyebrow: "Hospitals, health systems, post-acute care",
    headline: "Better patient care by design.",
    tagline: "Innovation that works. Security that holds.",
    summary:
      "Data, infrastructure, security, and governance foundations for clinical and administrative transformation.",
    intro: [
      "Regulatory complexity, fragmented data from decades of mergers, clinical skepticism, unclear ROI, and aging infrastructure — healthcare organizations face all of them at once.",
      "Inline Systems helps healthcare technology leaders find practical places to start, then use that progress to create momentum. The work is designed around environments where there is never a clean maintenance window.",
    ],
    priorities: [
      {
        title: "Clinical continuity",
        body: "Every change planned around patient care, with work windows that reflect how hospitals actually operate.",
      },
      {
        title: "PHI protection",
        body: "HIPAA-aligned encryption, logging, access control, and recovery designed for clinical systems.",
      },
      {
        title: "Connected care teams",
        body: "Communications across campuses, clinics, and home offices, integrated with EHR and nurse-call systems.",
      },
      {
        title: "Ransomware resilience",
        body: "Immutable backup, tested recovery, and 24x7 detection for one of the most targeted sectors.",
      },
    ],
    focus: [
      {
        title: "AI & Data",
        body: "Healthcare data is well protected but fragmented. We meet organizations where they are with practical plans for sustainable AI and analytics.",
        capability: "ai-and-data",
      },
      {
        title: "Applications",
        body: "Legacy clinical and administrative systems carry real risk. We modernize without disrupting patient care.",
        capability: "applications",
      },
      {
        title: "Cloud",
        body: "Cloud strategy that addresses PHI, interoperability, availability mandates, and the right placement for clinical workloads.",
        capability: "cloud",
      },
      {
        title: "Cybersecurity",
        body: "Zero Trust, SASE, 24x7 SOC coverage, and recovery expertise for an expanding attack surface.",
        capability: "cybersecurity",
      },
      {
        title: "Digital Workplace",
        body: "Microsoft Teams, UCaaS, and contact center that keep clinical and support staff in sync across every site.",
        capability: "digital-workplace",
      },
      {
        title: "Network & Infrastructure",
        body: "Compute, storage, and network built to the resilience and redundancy accreditors expect.",
        capability: "network-infrastructure",
      },
    ],
    icon: HeartPulse,
  },
  {
    slug: "higher-education",
    title: "Higher Education",
    eyebrow: "Colleges, universities, systems",
    headline: "Higher expectations. Fewer resources.",
    tagline: "A campus experience that keeps pace with students.",
    summary:
      "Modern networks, protected data, and digital experiences for institutions with flat budgets and shrinking teams.",
    intro: [
      "Higher education IT leaders are grappling with aging infrastructure, decentralized environments, relentless cyberthreats, and pressure to deliver AI-ready, always-on digital experiences — with flat budgets and a shrinking pool of skilled staff.",
      "Inline Systems has helped institutions modernize learning environments, enable hybrid education, and deliver the secure infrastructure and analytics that support student success and research.",
    ],
    priorities: [
      {
        title: "Campus-wide connectivity",
        body: "Self-healing wireless and smart building technology that works in lecture halls, residences, and remote classrooms.",
      },
      {
        title: "Student experience",
        body: "Academic, administrative, and student support services connected through modern collaboration tools.",
      },
      {
        title: "Research and records",
        body: "Layered security, identity protection, and compliance support for FERPA, CMMC, and HIPAA.",
      },
      {
        title: "Flat-budget modernization",
        body: "As-a-service models and phased roadmaps that move aging infrastructure without a capital spike.",
      },
    ],
    focus: [
      {
        title: "AI & Data",
        body: "Enrollment, engagement, and research data already exist. We unify the foundation so teams can act on trusted information.",
        capability: "ai-and-data",
      },
      {
        title: "Applications",
        body: "We modernize legacy systems and manage them end to end so IT can focus on students, faculty, and research.",
        capability: "applications",
      },
      {
        title: "Cloud",
        body: "Hybrid cloud strategy and data center modernization that supports hybrid learning without disrupting today's systems.",
        capability: "cloud",
      },
      {
        title: "Cybersecurity",
        body: "Layered security for open research networks and sensitive student records, with managed detection and compliance support.",
        capability: "cybersecurity",
      },
      {
        title: "Digital Workplace",
        body: "Modern collaboration and digital workspace solutions that remove friction from the campus experience.",
        capability: "digital-workplace",
      },
      {
        title: "Network & Infrastructure",
        body: "Campus networks engineered for devices, density, and the fastest speeds the institution has ever seen.",
        capability: "network-infrastructure",
      },
    ],
    icon: GraduationCap,
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    eyebrow: "Discrete, process, and industrial operations",
    headline: "Manufacturing IT for the speed of innovation.",
    tagline: "Keep production running. Make the plant floor intelligent.",
    summary:
      "Secure IT/OT convergence, plant-floor connectivity, and data foundations for Industry 4.0.",
    intro: [
      "Aging OT infrastructure, converging IT/OT environments, inconsistent network performance across plant floors, and manual processes are stretching manufacturing IT teams past their limits.",
      "Inline Systems delivers a unified manufacturing cloud and edge foundation with centralized management, secure convergence, and flexible as-a-service models — the data and network base that IoT, predictive analytics, and smart manufacturing require.",
    ],
    priorities: [
      {
        title: "IT/OT convergence",
        body: "Security architectures built for the plant floor, reducing risk without stopping production.",
      },
      {
        title: "Always-on connectivity",
        body: "LAN, WAN, Wi-Fi, and private 5G engineered for consistent performance across facilities.",
      },
      {
        title: "Production data",
        body: "Unified, governed manufacturing data that supports predictive maintenance and yield optimization.",
      },
      {
        title: "Lifecycle simplicity",
        body: "As-a-service consumption and centralized management that reduce operational strain.",
      },
    ],
    focus: [
      {
        title: "AI & Data",
        body: "Disconnected systems prevent manufacturers from acting on insight. We unify and govern manufacturing data for trusted analytics.",
        capability: "ai-and-data",
      },
      {
        title: "Applications",
        body: "ERP/MES integration and modern applications that reduce friction for operators and plant managers.",
        capability: "applications",
      },
      {
        title: "Cloud",
        body: "Hybrid cloud and migration services that connect plant floors, distribution centers, and headquarters.",
        capability: "cloud",
      },
      {
        title: "Cybersecurity",
        body: "Protection for converged industrial operations, aligned to NIST and CMMC, with uptime as a design constraint.",
        capability: "cybersecurity",
      },
      {
        title: "Digital Workplace",
        body: "Plant-floor Wi-Fi and collaboration tools for frontline and corporate employees.",
        capability: "digital-workplace",
      },
      {
        title: "Network & Infrastructure",
        body: "High-performance, always-on environments across every plant, line, and system.",
        capability: "network-infrastructure",
      },
    ],
    icon: Factory,
  },
  {
    slug: "retail",
    title: "Retail",
    eyebrow: "Stores, restaurants, and distributed chains",
    headline: "Building the store of the future.",
    tagline: "Connected stores. Protected data. Consistent experience.",
    summary:
      "Store networks, security, and data foundations for retailers running hundreds of distributed locations.",
    intro: [
      "Retail IT leaders navigate fragmented store infrastructure, inconsistent network builds, manual provisioning, and aging WAN environments — while being asked to support AI, analytics, and always-on customer experiences.",
      "Inline Systems modernizes enterprise and in-store technology for regional chains and global operators, then keeps it running with lifecycle managed services.",
    ],
    priorities: [
      {
        title: "Every-store consistency",
        body: "Templated network builds and automated provisioning that make the thousandth store as predictable as the first.",
      },
      {
        title: "Payment and guest data",
        body: "Layered security for POS, guest Wi-Fi, and cloud applications with PCI-DSS alignment.",
      },
      {
        title: "Operational relief",
        body: "Consolidated monitoring, ITSM, and automation that free internal teams for growth work.",
      },
      {
        title: "Connected retail",
        body: "IoT, computer vision, and edge analytics deployed on infrastructure that can support them.",
      },
    ],
    focus: [
      {
        title: "Security modernization",
        body: "Managed detection, identity, and endpoint protection designed for distributed store environments.",
        capability: "cybersecurity",
      },
      {
        title: "IT simplification",
        body: "Lifecycle managed services, consolidated monitoring, and predictable cost models for retail IT teams.",
        capability: "applications",
      },
      {
        title: "Modern network",
        body: "LAN, WAN, wireless, and data center environments engineered for consistent store performance.",
        capability: "network-infrastructure",
      },
      {
        title: "Data and AI readiness",
        body: "Inventory, demand, loss prevention, and customer data unified into a foundation teams can act on.",
        capability: "ai-and-data",
      },
      {
        title: "Customer experience",
        body: "Collaboration, digital workspace, and application integration that connect associates, customers, and support.",
        capability: "digital-workplace",
      },
      {
        title: "Smart store",
        body: "IoT and edge analytics deployed and managed across every location, prepared for continuous innovation.",
        capability: "network-infrastructure",
      },
    ],
    icon: ShoppingBag,
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}
