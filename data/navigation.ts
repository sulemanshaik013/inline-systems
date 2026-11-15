import { capabilities } from "./capabilities";
import { industries } from "./industries";

export type MenuLink = { label: string; href: string; description?: string };
export type MenuGroup = { title: string; href?: string; links: MenuLink[] };
export type NavMenu = {
  id: string;
  label: string;
  href: string;
  intro: string;
  groups: MenuGroup[];
  cta?: MenuLink;
};

const whatWeDoGroups: MenuGroup[] = capabilities.map((capability) => ({
  title: capability.title,
  href: `/what-we-do/${capability.slug}/`,
  links: capability.solutions.slice(0, 3).map((solution) => ({
    label: solution.title,
    href: `/what-we-do/${capability.slug}/${solution.slug}/`,
  })),
}));

export const menus: NavMenu[] = [
  {
    id: "what-we-do",
    label: "What we do",
    href: "/what-we-do/",
    intro: "Six solution areas, one accountable partner — from strategy through 24x7 operations.",
    groups: whatWeDoGroups,
    cta: { label: "Explore the full portfolio", href: "/what-we-do/" },
  },
  {
    id: "how-we-do-it",
    label: "How we do it",
    href: "/how-we-do-it/",
    intro: "Three ways to engage. No wrong place to start.",
    groups: [
      {
        title: "Engagement models",
        href: "/how-we-do-it/",
        links: [
          { label: "Consulting & Professional Services", href: "/how-we-do-it/consulting-professional-services/", description: "Advisory, delivery, and specialist talent." },
          { label: "Managed Services", href: "/how-we-do-it/managed-services/", description: "24x7 operations, co-managed or fully managed." },
          { label: "Technology Procurement", href: "/how-we-do-it/technology-procurement/", description: "Vendor-agnostic sourcing with real leverage." },
        ],
      },
      {
        title: "Our methodology",
        href: "/how-we-do-it/#methodology",
        links: [
          { label: "Assess", href: "/how-we-do-it/#methodology" },
          { label: "Design", href: "/how-we-do-it/#methodology" },
          { label: "Deploy", href: "/how-we-do-it/#methodology" },
          { label: "Operate", href: "/how-we-do-it/#methodology" },
        ],
      },
    ],
    cta: { label: "See how we work", href: "/how-we-do-it/" },
  },
  {
    id: "industries",
    label: "Industries",
    href: "/industries/",
    intro: "Built for the sectors where technology stakes are highest.",
    groups: [
      {
        title: "Industries",
        links: industries.map((industry) => ({
          label: industry.title,
          href: `/industries/${industry.slug}/`,
          description: industry.eyebrow,
        })),
      },
    ],
    cta: { label: "All industries", href: "/industries/" },
  },
  {
    id: "insights",
    label: "Insights",
    href: "/insights/",
    intro: "Clear thinking on AI, security, cloud, and the decisions that shape technology outcomes.",
    groups: [
      {
        title: "Read and explore",
        links: [
          { label: "Blog", href: "/insights/", description: "Practical analysis for IT and business leaders." },
          { label: "Industries", href: "/industries/", description: "Sector-specific technology constraints." },
          { label: "Partners", href: "/partners/", description: "The platforms and vendors behind the work." },
        ],
      },
      {
        title: "Explore by theme",
        links: [
          { label: "AI & data", href: "/insights/?topic=AI" },
          { label: "Cybersecurity", href: "/insights/?topic=Security" },
          { label: "Cloud", href: "/insights/?topic=Cloud" },
          { label: "Infrastructure", href: "/insights/?topic=Infrastructure" },
        ],
      },
    ],
    cta: { label: "Visit the blog", href: "/insights/" },
  },
  {
    id: "who-we-are",
    label: "Who we are",
    href: "/about/",
    intro: "Infrastructure specialists who design, deploy, and operate the systems businesses run on.",
    groups: [
      {
        title: "Company",
        links: [
          { label: "About Inline Systems", href: "/about/", description: "Who we are and how we work." },
          { label: "Locations", href: "/locations/", description: "Head office and delivery model." },
          { label: "Careers", href: "/careers/", description: "Work on real production environments." },
        ],
      },
      {
        title: "Work with us",
        links: [
          { label: "Contact", href: "/contact/", description: "Start a conversation." },
          { label: "Partners", href: "/partners/", description: "Technology partners." },
          { label: "Channel partners", href: "/partners/channel-partners/", description: "Extend what you deliver." },
        ],
      },
    ],
    cta: { label: "About Inline Systems", href: "/about/" },
  },
];

export const partnerLink = { label: "Partners", href: "/partners/" };

export const footerColumns: MenuGroup[] = [
  {
    title: "What we do",
    links: capabilities.map((capability) => ({
      label: capability.title,
      href: `/what-we-do/${capability.slug}/`,
    })),
  },
  {
    title: "How we do it",
    links: [
      { label: "Consulting & Professional Services", href: "/how-we-do-it/consulting-professional-services/" },
      { label: "Managed Services", href: "/how-we-do-it/managed-services/" },
      { label: "Technology Procurement", href: "/how-we-do-it/technology-procurement/" },
      { label: "Our methodology", href: "/how-we-do-it/#methodology" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about/" },
      { label: "Careers", href: "/careers/" },
      { label: "Locations", href: "/locations/" },
      { label: "Contact", href: "/contact/" },
    ],
  },
  {
    title: "Insights",
    links: [
      { label: "Blog", href: "/insights/" },
      { label: "Industries", href: "/industries/" },
      { label: "Partners", href: "/partners/" },
      { label: "Channel partners", href: "/partners/channel-partners/" },
    ],
  },
];
