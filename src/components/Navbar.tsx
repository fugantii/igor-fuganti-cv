"use client";

import { FileDown } from "lucide-react";
import { CONTACT_INFO, type Locale, type NavItem } from "@/data/profile";

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  navItems: NavItem[];
  downloadLabel: string;
  labels: {
    primaryNav: string;
    mobileNav: string;
    languageSwitcher: string;
  };
}

export function Navbar({
  locale,
  onLocaleChange,
  navItems,
  downloadLabel,
  labels,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm print:hidden">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-[#0F2A4A] transition-colors hover:text-[#1E3A5F]"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#0F2A4A] text-xs font-bold tracking-wide text-white">
            IF
          </span>
          <span>Igor Fuganti</span>
        </a>

        <nav
          aria-label={labels.primaryNav}
          className="hidden items-center gap-6 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-sm font-medium text-[#475569] transition-colors hover:text-[#0F2A4A]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label={labels.languageSwitcher}
            className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => onLocaleChange("en")}
              aria-pressed={locale === "en"}
              className={`cursor-pointer rounded px-2.5 py-1 transition-colors ${
                locale === "en"
                  ? "bg-[#0F2A4A] text-white shadow-xs"
                  : "text-[#475569] hover:text-[#0F2A4A]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLocaleChange("de")}
              aria-pressed={locale === "de"}
              className={`cursor-pointer rounded px-2.5 py-1 transition-colors ${
                locale === "de"
                  ? "bg-[#0F2A4A] text-white shadow-xs"
                  : "text-[#475569] hover:text-[#0F2A4A]"
              }`}
            >
              DE
            </button>
          </div>

          <a
            href={CONTACT_INFO.cvPath}
            download="Lebenslauf_Igor_Fuganti.pdf"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#0F2A4A] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#163A63] sm:text-sm"
          >
            <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{downloadLabel}</span>
          </a>
        </div>
      </div>

      {/* Compact mobile section jump bar */}
      <nav
        aria-label={labels.mobileNav}
        className="flex items-center gap-4 overflow-x-auto border-t border-slate-100 px-4 py-2 text-xs font-medium text-[#475569] md:hidden"
      >
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="shrink-0 whitespace-nowrap hover:text-[#0F2A4A]"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
