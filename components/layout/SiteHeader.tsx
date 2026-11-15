"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FocusEvent } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Wordmark } from "@/components/brand/Wordmark";
import { menus, partnerLink } from "@/data/navigation";
import { MobileNav } from "./MobileNav";

const CLOSE_DELAY = 160;

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  const cancelClose = useCallback(() => window.clearTimeout(closeTimer.current), []);
  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), CLOSE_DELAY);
  }, [cancelClose]);
  const openNow = useCallback(
    (id: string) => {
      cancelClose();
      setOpenMenu(id);
    },
    [cancelClose],
  );
  const closeAll = useCallback(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    closeAll();
  }, [pathname, closeAll]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (openMenu) document.getElementById(`trigger-${openMenu}`)?.focus();
      closeAll();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openMenu, closeAll]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!headerRef.current?.contains(event.relatedTarget as Node | null)) setOpenMenu(null);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const activeMenu = menus.find((menu) => menu.id === openMenu);

  return (
    <header
      ref={headerRef}
      onBlur={handleBlur}
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || openMenu || mobileOpen
          ? "border-line bg-canvas/92 shadow-[0_12px_30px_-30px_rgba(6,38,37,0.5)] backdrop-blur-xl"
          : "border-transparent bg-canvas"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-teal-800 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>

      <div className="container-page flex h-[76px] items-center justify-between gap-4">
        <Wordmark className="relative z-10" />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center">
            {menus.map((menu) => {
              const open = openMenu === menu.id;
              return (
                <li key={menu.id} onPointerEnter={() => openNow(menu.id)} onPointerLeave={scheduleClose}>
                  <button
                    id={`trigger-${menu.id}`}
                    type="button"
                    aria-expanded={open}
                    aria-controls={`panel-${menu.id}`}
                    onClick={() => (open ? setOpenMenu(null) : openNow(menu.id))}
                    className={`inline-flex items-center gap-1.5 rounded px-3 py-2 text-[0.87rem] font-medium transition-colors ${
                      open || isActive(menu.href) ? "text-teal-800" : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    {menu.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180 text-teal-600" : "text-ink-mute"}`}
                    />
                  </button>
                </li>
              );
            })}
            <li>
              <Link
                href={partnerLink.href}
                aria-current={isActive(partnerLink.href) ? "page" : undefined}
                className={`relative inline-flex items-center rounded px-3 py-2 text-[0.87rem] font-medium transition-colors ${
                  isActive(partnerLink.href) ? "text-teal-800" : "text-ink-soft hover:text-ink"
                }`}
              >
                {partnerLink.label}
                {isActive(partnerLink.href) && <span aria-hidden="true" className="absolute inset-x-3 -bottom-0.5 h-px bg-teal-700" />}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/contact/"
            className="group hidden items-center gap-2 rounded-[0.35rem] bg-teal-800 px-4 py-2.5 text-[0.85rem] font-semibold text-white transition-colors hover:bg-teal-950 sm:inline-flex"
          >
            Contact
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => {
              setMobileOpen((value) => !value);
              setOpenMenu(null);
            }}
            className="grid h-10 w-10 place-items-center rounded border border-line-strong text-ink transition-colors hover:border-teal-700 hover:text-teal-800 lg:hidden"
          >
            {mobileOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={`absolute inset-x-0 top-full hidden border-b border-line bg-paper shadow-[0_30px_60px_-40px_rgba(6,38,37,0.5)] transition-[opacity,transform] duration-200 lg:block ${
          activeMenu ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"
        }`}
        onPointerEnter={cancelClose}
        onPointerLeave={scheduleClose}
      >
        {activeMenu && (
          <div id={`panel-${activeMenu.id}`} role="region" aria-label={`${activeMenu.label} menu`} className="container-page py-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
              <p className="max-w-xl text-[0.9rem] leading-relaxed text-ink-soft">{activeMenu.intro}</p>
              {activeMenu.cta && (
                <Link href={activeMenu.cta.href} className="link-arrow text-[0.85rem]">
                  {activeMenu.cta.label}
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>

            {activeMenu.groups.length > 1 ? (
              <div className="grid gap-x-10 gap-y-7 pt-6 md:grid-cols-2 xl:grid-cols-3">
                {activeMenu.groups.map((group) => (
                  <div key={group.title}>
                    <Link
                      href={group.href ?? activeMenu.href}
                      className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-teal-800 transition-colors hover:text-teal-950"
                    >
                      {group.title}
                    </Link>
                    <ul className="mt-3 space-y-1.5">
                      {group.links.map((link) => (
                        <li key={link.href + link.label}>
                          <Link
                            href={link.href}
                            className="group inline-flex items-start gap-1 text-[0.88rem] leading-snug text-ink-soft transition-colors hover:text-teal-800"
                          >
                            <span>{link.label}</span>
                            <ArrowRight
                              aria-hidden="true"
                              className="mt-1 h-3 w-3 shrink-0 opacity-0 transition-all group-hover:opacity-100"
                            />
                          </Link>
                          {link.description && <p className="mt-0.5 text-[0.78rem] text-ink-mute">{link.description}</p>}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid gap-x-10 gap-y-4 pt-6 sm:grid-cols-2 lg:grid-cols-3">
                {activeMenu.groups[0].links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group border-t border-line pt-3 transition-colors hover:border-teal-200"
                  >
                    <span className="flex items-center justify-between gap-2 text-[0.95rem] font-medium text-ink group-hover:text-teal-800">
                      {link.label}
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-ink-mute transition-transform group-hover:translate-x-0.5 group-hover:text-teal-700" />
                    </span>
                    {link.description && <span className="mt-1 block text-[0.78rem] text-ink-mute">{link.description}</span>}
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <MobileNav open={mobileOpen} onNavigate={closeAll} />
    </header>
  );
}
