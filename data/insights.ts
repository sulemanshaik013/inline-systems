export type PostSection = { heading: string; paragraphs: string[]; bullets?: string[] };

export type Post = {
  slug: string;
  title: string;
  dek: string;
  author: string;
  date: string;
  dateISO: string;
  readTime: string;
  topic: "AI" | "Security" | "Cloud" | "Infrastructure" | "Digital Workplace" | "Strategy" | "Industries";
  summary: string;
  takeaways: string[];
  sections?: PostSection[];
  featured?: boolean;
};

export const posts: Post[] = [
  {
    slug: "simplify-network-security-without-adding-staff",
    title: "How mid-sized companies can simplify network security without adding staff",
    dek: "Plain-English answers to the questions IT leaders ask about managed network and security services.",
    author: "Inline Systems Team",
    date: "November 12, 2026",
    dateISO: "2026-11-12",
    readTime: "7 min read",
    topic: "Security",
    summary:
      "Growing organizations keep adding sites, devices, and cloud apps while network and security engineers become harder to hire. This piece answers the operational questions IT leaders ask most often.",
    takeaways: [
      "Every new site, device, and cloud app is another door to protect — and the seams between tools are where trouble slips in.",
      "Consolidating networking and security onto one platform removes blind spots and gives one point of control.",
      "A managed subscription turns hardware refresh and 24x7 coverage into predictable operating cost.",
      "Auditors and insurers want consistent configuration and continuous monitoring — evidence lean teams struggle to produce alone.",
    ],
    sections: [
      {
        heading: "Start with the seams",
        paragraphs: [
          "Most mid-sized environments accumulated security tools one purchase at a time. Each vendor brings its own console, update schedule, and way of writing rules. The inconsistency between them creates blind spots that attackers can find and auditors will ask about.",
          "Consolidating switching, firewalls, wireless, and SD-WAN onto a single operating system gives one consistent policy and one place to see the whole network. It also makes growth easier: a new site receives a proven template instead of a bespoke build.",
        ],
      },
      {
        heading: "Coverage is a staffing decision",
        paragraphs: [
          "Ransomware does not keep business hours. For many organizations, the honest constraint is not tooling but the number of experienced engineers available to watch the environment overnight and through weekends.",
          "The important question is not only whether monitoring exists, but who performs it and whether they know your network. The engineers who design the environment should be the engineers who operate it, with direct access rather than a ticket queue.",
        ],
      },
      {
        heading: "The economics of a managed subscription",
        paragraphs: [
          "A fair comparison against in-house management includes equipment and refresh cycles, licensing, salaries and benefits for round-the-clock coverage, training, certification, and recruiting when someone leaves.",
          "A managed subscription rolls those costs into one predictable payment, with hardware refreshed as part of the service. For organizations with lean teams, that also removes the capital spike that stalls upgrades.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "ai-native-networking-platform-is-half-the-decision",
    title: "AI-native networking: the platform is only half the decision",
    dek: "The innovation is real, but the ticket queue hasn't noticed.",
    author: "Inline Systems Team",
    date: "November 4, 2026",
    dateISO: "2026-11-04",
    readTime: "4 min read",
    topic: "Infrastructure",
    summary:
      "AI-native networking platforms can correlate telemetry and recommend fixes, but the operating model determines whether any of that reaches the ticket queue.",
    takeaways: [
      "A platform decision is also an operations decision — someone has to act on what the platform surfaces.",
      "Modern NetOps requires automation, data fluency, and the judgment to supervise AI-assisted systems.",
      "Co-managed and fully managed models close the talent gap without ripping out what works.",
      "Ask whether a platform reports device health or service health, needs an overlay, and reacts or predicts.",
    ],
    sections: [
      {
        heading: "The demo ends. The queue remains.",
        paragraphs: [
          "Nearly every networking platform now advertises AI: telemetry that correlates on its own, a single root cause pulled from a hundred symptoms, an assistant that explains what to do next. The capability is genuine.",
          "The problem is operational. An administrator still receives the Friday-night alert. A single failure still produces twenty tickets triaged one at a time. The operating model still depends on one engineer's institutional knowledge.",
        ],
      },
      {
        heading: "Three operating models",
        paragraphs: [
          "Every organization running an AI-native network ends up with one of three models: fully in-house, co-managed, or fully outsourced as a managed service. Each carries different tradeoffs in control, coverage, cost predictability, and accountability.",
          "For most mid-market teams, fully in-house means staffing for a capability that is difficult to sustain. Co-managed and managed models exist to close that gap — and none require removing what already works. Phased adoption is usually the strongest path.",
        ],
      },
      {
        heading: "Distinguishing AI-native from AI-enabled",
        paragraphs: [
          "Three questions separate the two. Does the platform know device health or service health? Does telemetry require a separate overlay to collect? And is it reactive or proactive — what does it do on a Sunday night, and how many users must be affected before it flags an issue?",
          "Ask for a demonstration, not a datasheet. A platform that can detect an issue should also explain it in plain language, guide staff to resolution, and where appropriate act.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "five-rungs-of-ai-value",
    title: "From task to transformation: the five rungs of AI value",
    dek: "Why AI pilots aren't boosting your P&L — and what changes when they do.",
    author: "Inline Systems Team",
    date: "October 14, 2026",
    dateISO: "2026-10-14",
    readTime: "5 min read",
    topic: "AI",
    summary:
      "Most teams feel productivity gains from AI before finance can see them. The reason is structural: task-level savings only reach the P&L when work is redesigned around them.",
    takeaways: [
      "Task-level time savings are real but rarely CFO-visible on their own.",
      "The first two rungs of value benefit individuals; the top three require redesigning how teams work.",
      "Cross-departmental processes such as RFP responses and content production hold the largest returns.",
      "Provisioning AI tools is not governance — value depends on the operating model around them.",
    ],
    sections: [
      {
        heading: "The productivity paradox",
        paragraphs: [
          "Teams summarize documents in minutes and draft in twenty minutes what once took a morning. People like what the tools let them do. Then a leader lowers their voice and says the gains are not in the numbers.",
          "That does not mean the work is wrong. It means AI is producing additional capacity — more work absorbed with the same headcount — rather than a line item finance can point to. Capacity is real value; it just isn't a P&L result yet.",
        ],
      },
      {
        heading: "Five rungs, one ladder",
        paragraphs: [
          "Value is captured in five places, and they are not interchangeable. The bottom two rungs serve individuals: assisted tasks and personal productivity. The top three reach the P&L: team workflow, departmental redesign, and cross-departmental or business-model change.",
          "The timeline changes as you climb. The first two rungs can be reached quickly once a platform is in place. Departmental work takes longer. Cross-departmental work — RFP responses, statements of work, content production — requires rethinking how teams coordinate, which is exactly why the money is there and why it is slow.",
        ],
      },
      {
        heading: "Governing, not just provisioning",
        paragraphs: [
          "Buying licenses is provisioning. Governing means defining which use cases are approved, who owns the output, what data can be used, and how outcomes are measured.",
          "Organizations that treat AI as a work-redesign program, rather than a tool rollout, are the ones whose results eventually appear in the numbers.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "healthcare-before-you-buy-an-ai-factory",
    title: "Healthcare: answer this question before you buy an AI Factory",
    dek: "Hardware costs and availability aren't the only critical factors.",
    author: "Inline Systems Team",
    date: "October 6, 2026",
    dateISO: "2026-10-06",
    readTime: "4 min read",
    topic: "AI",
    summary:
      "An AI Factory moves the entire model lifecycle in-house. Before investing, healthcare organizations should ask whether they have a working AI Center of Excellence to own it.",
    takeaways: [
      "Owning an AI Factory means owning guardrails, evaluation, and audit trails — not just hardware.",
      "Most health systems have deployed third-party AI, but far fewer have dedicated testing environments or mature strategy.",
      "An AI Center of Excellence owns use-case selection, data handling, and proof of model behavior.",
      "Infrastructure without governance produces an expensive cluster running a handful of pilots.",
    ],
    sections: [
      {
        heading: "Ownership raises the bar",
        paragraphs: [
          "When an organization consumes a public model, someone else owns the guardrails, evaluation, and audit trail. An AI Factory changes that: it moves every bit of the lifecycle inside the organization.",
          "That is an attractive level of control for hospitals and health systems, and it is also a significant governance obligation. Hardware quantities and lead times matter, but they are not the first question.",
        ],
      },
      {
        heading: "Is adoption outrunning readiness?",
        paragraphs: [
          "Research from the Center for Connected Medicine at UPMC and KLAS Research found that more than 90% of health systems have deployed third-party AI, mostly in clinical documentation and revenue cycle. Only 44% have dedicated testing environments, and 63% describe their strategy as developing or ad hoc.",
          "Governance is thinner still. In a survey of 182 hospital leaders, Black Book Research found that only 22% were highly confident they could produce a complete AI audit trail within 30 days, and just 29% had enforced policies covering model inventory, lineage, and signoffs.",
        ],
      },
      {
        heading: "The Center of Excellence is the precondition",
        paragraphs: [
          "An AI Center of Excellence is a cross-functional unit that centralizes expertise and standards: strategy, guidelines, compliance support, and risk ownership. In healthcare, it should include legal, compliance, HR, revenue cycle, nursing leadership, and practicing physicians.",
          "A functioning CoE owns three questions no vendor can answer: which use cases are real, what happens to patient data, and what proves the model behaved as intended. Without those answers, infrastructure investment is premature.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "great-virtualization-reset-regulated-industries",
    title: "Why the Great Virtualization Reset looks different in regulated industries",
    dek: "Four requirements to guide migration planning and execution.",
    author: "Inline Systems Team",
    date: "October 5, 2026",
    dateISO: "2026-10-05",
    readTime: "5 min read",
    topic: "Cloud",
    summary:
      "Licensing changes are pushing virtual workloads off VMware on someone else's timeline. Regulated organizations have additional requirements that should shape the migration plan.",
    takeaways: [
      "Replatforming decisions should start with workload requirements, not vendor deadlines.",
      "Compliance, data residency, and audit evidence constrain where regulated workloads can run.",
      "A sequenced migration reduces the risk of a forced cutover.",
    ],
  },
  {
    slug: "five-things-hospital-leaders-told-us",
    title: "Five things hospital and health system leaders told us",
    dek: "What we heard, and why we went to listen.",
    author: "Inline Systems Team",
    date: "September 23, 2026",
    dateISO: "2026-09-23",
    readTime: "5 min read",
    topic: "Industries",
    summary:
      "A field note from conversations with healthcare technology leaders about AI readiness, security, staffing, and where they are choosing to start.",
    takeaways: [
      "Healthcare leaders want practical starting points, not another transformation framework.",
      "Security and data readiness remain the gating items for AI.",
      "Staffing constraints make managed support a strategic lever, not a cost tactic.",
    ],
  },
  {
    slug: "first-ai-agent-should-be-boring",
    title: "Mid-market organizations: your first AI agent should be boring",
    dek: "Get unstuck from the sprawl-or-stall loop.",
    author: "Inline Systems Team",
    date: "September 4, 2026",
    dateISO: "2026-09-04",
    readTime: "4 min read",
    topic: "AI",
    summary:
      "The most useful first agent is rarely the most impressive one. Narrow scope, clear ownership, and measurable output beat ambition without an operating model.",
    takeaways: [
      "Choose a task with clear inputs, outputs, and an existing owner.",
      "Measure accuracy and time saved before expanding scope.",
      "Governance and monitoring should exist before the second agent does.",
    ],
  },
  {
    slug: "automated-pen-testing-human-in-the-loop",
    title: "Why automated penetration testing still needs a human in the loop",
    dek: "Automation introduces new risks alongside new coverage.",
    author: "Inline Systems Team",
    date: "September 2, 2026",
    dateISO: "2026-09-02",
    readTime: "2 min read",
    topic: "Security",
    summary:
      "Continuous automated testing expands coverage, but validation and business context still determine which findings matter and how they should be fixed.",
    takeaways: [
      "Automation increases frequency; human validation increases signal.",
      "Business context changes severity and remediation priority.",
      "Testing should feed a remediation program, not a report archive.",
    ],
  },
  {
    slug: "technology-pricing-volatility",
    title: "The price isn't what it was: navigating technology pricing volatility",
    dek: "If a quote from last quarter still looks valid, check again.",
    author: "Inline Systems Team",
    date: "March 23, 2026",
    dateISO: "2026-03-23",
    readTime: "4 min read",
    topic: "Strategy",
    summary:
      "Hardware lead times, licensing changes, and currency movement are making enterprise technology pricing less predictable. Planning assumptions need to reflect that.",
    takeaways: [
      "Build pricing contingency into multi-year plans.",
      "Lock in renewals earlier where terms allow.",
      "Use partner leverage to understand where the market is moving.",
    ],
  },
];

export const insightTopics = ["All", "AI", "Security", "Cloud", "Infrastructure", "Digital Workplace", "Strategy", "Industries"] as const;

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
