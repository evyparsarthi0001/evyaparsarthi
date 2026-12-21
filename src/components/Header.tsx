"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { nav, site, waLink } from "@/lib/site";
import { Logo, WhatsAppIcon } from "./ui";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div className={`border-b bg-white/95 backdrop-blur transition-shadow ${scrolled ? "border-line shadow-[0_6px_24px_-12px_rgba(11,29,58,0.25)]" : "border-transparent"}`}>
        <div className="container-x flex h-[74px] items-center justify-between gap-4">
          <Logo />

          <nav className="hidden items-center lg:flex" aria-label="Main">
            {nav.map((item) =>
              item.children ? (
                <div key={item.label} className="group relative">
                  <Link href={item.href} className="flex items-center gap-1 rounded-lg px-2 py-2 text-[14px] xl:px-2.5 xl:text-[14.5px] font-semibold whitespace-nowrap text-ink hover:text-brand">
                    {item.label}
                    <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
                  </Link>
                  <div className="invisible absolute left-1/2 top-full grid w-[560px] -translate-x-1/2 translate-y-2 grid-cols-2 gap-6 rounded-2xl border border-line bg-white p-5 opacity-0 shadow-2xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    {["Core services", "Marketplaces"].map((g) => (
                      <div key={g}>
                        <p className="mb-2 px-3 text-[11px] font-extrabold tracking-wider text-brand uppercase">{g}</p>
                        {item.children.filter((c) => c.group === g).map((c) => (
                          <Link key={c.href} href={c.href} className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-ink hover:bg-brand-soft hover:text-brand">
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <Link key={item.label} href={item.href} className="rounded-lg px-2 py-2 text-[14px] xl:px-2.5 xl:text-[14.5px] font-semibold whitespace-nowrap text-ink hover:text-brand">
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden items-center gap-1.5 lg:flex">
            <a href={site.social.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="hidden 2xl:grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-brand-soft hover:text-brand">
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>
            </a>
            <a href={site.social.facebook} target="_blank" rel="noopener" aria-label="Facebook" className="hidden 2xl:grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-brand-soft hover:text-brand">
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true"><path d="M14 8.5V6.9c0-.7.5-1 1-1h2V2.5h-2.8C11.6 2.5 10 4.2 10 6.6v1.9H7.5V12H10v9.5h4V12h2.6l.5-3.5H14z" /></svg>
            </a>
            <a href={waLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" className="hidden h-9 xl:grid w-9 place-items-center rounded-full bg-[#e7f8ee] text-whatsapp hover:bg-whatsapp hover:text-white"><WhatsAppIcon /></a>
            <Link href="/contact-us" className="btn btn-accent ml-2 whitespace-nowrap">Free audit</Link>
          </div>

          <button
            className="rounded-lg p-2 text-navy lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute inset-x-0 top-full max-h-[80vh] overflow-y-auto border-b border-line bg-white shadow-xl lg:hidden"
            aria-label="Mobile"
          >
            <div className="container-x py-4">
              {nav.map((item) => (
                <div key={item.label} className="border-b border-line last:border-0">
                  <Link href={item.href} onClick={() => setOpen(false)} className="block py-3.5 text-base font-semibold text-ink">
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="pb-3 pl-3">
                      {item.children.map((c) => (
                        <Link key={c.href} href={c.href} onClick={() => setOpen(false)} className="block py-2 text-sm text-muted">
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="mt-4 grid gap-3">
                <Link href="/contact-us" onClick={() => setOpen(false)} className="btn btn-accent">Get free audit</Link>
                <a href={waLink()} target="_blank" rel="noopener" className="btn btn-wa"><WhatsAppIcon /> Chat on WhatsApp</a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
