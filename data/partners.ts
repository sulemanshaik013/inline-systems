export type Partner = {
  name: string;
};

export type PartnerCategory = {
  name: string;
  description: string;
  partners: Partner[];
};

const partner = (name: string): Partner => ({ name });

export const partnerCategories: PartnerCategory[] = [
  {
    name: "Compute & Storage",
    description: "Servers, storage and converged platforms for the data center core.",
    partners: [
      partner("IBM"),
      partner("Hewlett Packard Enterprise"),
      partner("Dell"),
      partner("Lenovo"),
      partner("NetApp"),
      partner("Hitachi"),
    ],
  },
  {
    name: "Virtualization & Platforms",
    description: "Virtualization, hyperconverged, operating system and database platforms.",
    partners: [
      partner("Nutanix"),
      partner("Red Hat"),
      partner("Omnissa"),
      partner("VMware"),
      partner("Oracle"),
    ],
  },
  {
    name: "Cloud",
    description: "Public cloud platforms for hybrid and cloud-native workloads.",
    partners: [partner("AWS"), partner("Microsoft Azure"), partner("Google Cloud"), partner("IBM Cloud")],
  },
  {
    name: "Networking",
    description: "Campus, data center and application delivery networking.",
    partners: [partner("Cisco"), partner("Aruba"), partner("Mellanox"), partner("Radware")],
  },
  {
    name: "Security",
    description: "Perimeter, network, access and cloud security.",
    partners: [
      partner("Fortinet"),
      partner("Palo Alto Networks"),
      partner("Check Point"),
      partner("Zscaler"),
      partner("Netskope"),
      partner("Barracuda"),
    ],
  },
  {
    name: "Data Protection",
    description: "Backup, recovery and business continuity.",
    partners: [partner("Veeam"), partner("Commvault")],
  },
  {
    name: "Data Center Facilities",
    description: "Power, racks, cabling and KVM infrastructure.",
    partners: [partner("Legrand"), partner("ATEN")],
  },
];

export const partnerStats = [
  { value: "7", label: "technology partner categories" },
  { value: "29", label: "platform and infrastructure partners" },
  { value: "Multi-vendor", label: "certified engineering across the stack" },
  { value: "24x7", label: "operations coverage behind the ecosystem" },
];

export const channelBenefits = [
  "Access to a broader solution set across compute, cloud, networking and security",
  "A delivery team that can implement and support what you recommend",
  "One accountable engineering team across design, deployment and operations",
  "Vendor relationships and procurement support behind every engagement",
];

export const partnerCta = {
  title: "Ready to talk to an expert?",
  body: "Tell us where you are, and we will help you figure out what to build next.",
  href: "/contact/",
  label: "Start a conversation",
};
