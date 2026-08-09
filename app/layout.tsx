import type { Metadata } from "next";
import { Cormorant_Garamond, Figtree } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const figtree = Figtree({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-figtree", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Thryve HQ | Business Infrastructure for Contractors", template: "%s | Thryve HQ" },
  description: "Business Infrastructure & Growth Consulting for residential and commercial contractors.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${figtree.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <a href="#main-content" className="sr-only fixed left-4 top-4 z-[100] rounded bg-white px-4 py-2 focus:not-sr-only">
          Skip to main content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
