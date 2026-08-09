import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-brown-deep text-paper">
      <div className="container-shell grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr] lg:py-20">
        <div>
          <Link href="/" className="font-display text-3xl font-semibold tracking-[-0.035em]">Thryve HQ</Link>
          <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-paper/55">The Outsourced Growth Department</p>
          <p className="mt-5 max-w-sm text-sm leading-7 text-paper/65">Business Infrastructure &amp; Growth Consulting for residential and commercial contractors.</p>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-clay">Latino-Owned &amp; Operated</p>
        </div>
        <div>
          <p className="eyebrow !text-white/45">Explore</p>
          <div className="mt-5 flex flex-col gap-3 text-sm text-white/75">
            <Link href="/assessment" className="hover:text-white">Growth Readiness Assessment</Link>
            <Link href="/results" className="hover:text-white">Assessment results</Link>
            <Link href="/founding-partners" className="hover:text-white">Founding Partner pathway</Link>
          </div>
        </div>
        <div>
          <p className="eyebrow !text-white/45">Governance</p>
          <div className="mt-5 flex flex-col gap-3 text-sm text-white/75"><Link href="/privacy" className="hover:text-white">Privacy &amp; responsible AI</Link></div>
        </div>
      </div>
      <div className="border-t border-white/10"><div className="container-shell flex flex-col gap-2 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} Thryve HQ. All rights reserved.</p><p>Strategy stays human-led.</p></div></div>
    </footer>
  );
}
