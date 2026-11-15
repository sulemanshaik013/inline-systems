"use client";

import Link from "next/link";
import { ArrowRight, ChevronDown, MapPin } from "lucide-react";
import { menus, partnerLink } from "@/data/navigation";

type MobileNavProps = {
  open: boolean;
  onNavigate: () => void;
};

export function MobileNav({ open, onNavigate }: MobileNavProps) {
  return (
    <div
      id="mobile-nav"
      aria-hidden={!open}
      className={`absolute inset-x-0 top-full h-[calc(100dvh-76px)] overflow-y-auto border-t border-line bg-canvas lg:hidden ${
        open ? "" : "hidden"
      }`}
    >
      <nav aria-label="Mobile" className="container-page py-6">
        <ul className="divide-y divide-line">
          {menus.map((menu) => (
            <li key={menu.id}>
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between py-4">
                  <span className="font-heading text-[1.3rem] text-ink">{menu.label}</span>
                  <ChevronDown aria-hidden="true" className="h-4 w-4 text-ink-mute transition-transform group-open:rotate-180" />
                </summary>
                <div className="pb-5">
                  <Link
                    href={menu.href}
                    onClick={onNavigate}
                    className="inline-flex items-center gap-1.5 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-teal-800"
                  >
                    Overview
                    <ArrowRight aria-hidden="true" className="h-3 w-3" />
                  </Link>
                  <div className="mt-4 grid gap-5 sm:grid-cols-2">
                    {menu.groups.map((group) => (
                      <div key={group.title}>
                        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">{group.title}</p>
                        <ul className="mt-2 space-y-1">
                          {group.links.map((link) => (
                            <li key={link.href + link.label}>
                              <Link
                                href={link.href}
                                onClick={onNavigate}
                                className="block py-1.5 text-[0.92rem] text-ink-soft"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </details>
            </li>
          ))}
          <li>
            <Link
              href={partnerLink.href}
              onClick={onNavigate}
              className="flex items-center justify-between py-4 font-heading text-[1.3rem] text-ink"
            >
              {partnerLink.label}
              <ArrowRight aria-hidden="true" className="h-4 w-4 text-ink-mute" />
            </Link>
          </li>
        </ul>

        <div className="mt-7 flex flex-col gap-3">
          <Link
            href="/contact/"
            onClick={onNavigate}
            className="btn btn-primary w-full justify-between"
          >
            Start a conversation
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <div className="flex items-center gap-2 text-[0.8rem] text-ink-mute">
            <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
            Headquartered in Bengaluru, India
          </div>
        </div>
      </nav>
    </div>
  );
}
