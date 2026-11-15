const partners = [
  "IBM",
  "Hewlett Packard Enterprise",
  "Dell",
  "Lenovo",
  "NetApp",
  "Nutanix",
  "Red Hat",
  "AWS",
  "Microsoft Azure",
  "Cisco",
  "Fortinet",
  "Palo Alto Networks",
];

export function PartnerMarquee() {
  return (
    <div className="marquee-mask overflow-hidden">
      <div className="marquee-track flex w-max items-center gap-10 pr-10">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 ? "true" : undefined}
            className="flex items-center gap-10"
          >
            {partners.map((partner) => (
              <li key={`${copy}-${partner}`} className="whitespace-nowrap font-heading text-[1.1rem] tracking-[-0.01em] text-ink-soft/75 transition-colors hover:text-teal-800">
                {partner}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
