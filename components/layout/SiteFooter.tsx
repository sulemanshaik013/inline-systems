import Link from "next/link";
import { MapPin } from "lucide-react";
import { Wordmark } from "@/components/brand/Wordmark";
import { footerColumns } from "@/data/navigation";
import { offices, site } from "@/data/company";

export function SiteFooter() {
  const hq = offices[0];

  return (
    <footer id="site-footer" className="surface-ink relative overflow-hidden">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-page relative">
        <div className="grid gap-12 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-4">
            <Wordmark tone="light" />
            <p className="mt-6 max-w-xs text-[0.9rem] leading-relaxed text-white/62">
              Enterprise infrastructure designed, integrated, and operated from Bengaluru — across cloud, data center,
              networking, cybersecurity, and managed services.
            </p>
            <div className="mt-8 flex items-start gap-2.5 text-[0.8rem] leading-relaxed text-white/55">
              <MapPin aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>
                {hq.role} — {hq.address}
              </span>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/45">{column.title}</p>
                <ul className="mt-4 space-y-2">
                  {column.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link href={link.href} className="text-[0.85rem] text-white/72 transition-colors hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/12 py-6 text-[0.75rem] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/locations/" className="transition-colors hover:text-white/80">
              Locations
            </Link>
            <Link href="/contact/" className="transition-colors hover:text-white/80">
              Contact
            </Link>
            <Link href="/insights/" className="transition-colors hover:text-white/80">
              Insights
            </Link>
            <Link href="/partners/" className="transition-colors hover:text-white/80">
              Partners
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
