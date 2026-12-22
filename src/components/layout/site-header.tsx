import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandMark } from "@/components/layout/brand-mark";

const NAV_ITEMS = [
  { href: "#masalah", label: "Kenapa Penting" },
  { href: "#cara-kerja", label: "Cara Kerja" },
  { href: "#gaya-belajar", label: "Gaya Belajar" },
  { href: "#faq", label: "FAQ" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Langsung ke konten utama
      </a>
      <div className="mx-auto flex h-16 w-full max-w-[1160px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <BrandMark />

        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-brand-slate transition-colors duration-150 hover:text-primary focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <Link
          href="/quiz"
          className="inline-flex h-10 items-center gap-1.5 rounded-[10px] bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-px"
        >
          Mulai Kuis
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
