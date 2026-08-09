"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Close, Menu } from "@/components/icons";

const links = [
  { href: "/#infrastructure", label: "What we strengthen" },
  { href: "/founding-partners", label: "Founding partners" },
  { href: "/#about", label: "About" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ivory/90 backdrop-blur-md">
      <div className="container-shell flex h-[76px] items-center justify-between">
        <Link href="/" className="flex flex-col leading-none" onClick={() => setOpen(false)} aria-label="Thryve HQ home"><span className="font-display text-2xl font-semibold tracking-[-0.035em] text-brown-deep">Thryve HQ</span><span className="mt-1 hidden text-[0.5rem] font-bold uppercase tracking-[0.18em] text-brown-soft sm:block">The Outsourced Growth Department</span></Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {links.map((link) => <Link key={link.href} href={link.href} className="text-sm font-semibold text-ink/70 transition hover:text-forest">{link.label}</Link>)}
          <Link href="/assessment" className="button-primary button-header">Take the assessment <ArrowUpRight /></Link>
        </nav>
        <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 lg:hidden" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)}>
          {open ? <Close /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="mobile-navigation" className="absolute inset-x-0 top-full border-y border-line bg-ivory p-5 lg:hidden" aria-label="Mobile navigation">
          <div className="container-shell flex flex-col items-stretch gap-1 px-0">
            {links.map((link) => <Link key={link.href} href={link.href} className="border-b border-line px-3 py-3 text-base font-semibold hover:bg-ivory-soft" onClick={() => setOpen(false)}>{link.label}</Link>)}
            <Link href="/assessment" className="button-primary mt-3" onClick={() => setOpen(false)}>Take the assessment <ArrowUpRight /></Link>
          </div>
        </nav>
      )}
    </header>
  );
}
