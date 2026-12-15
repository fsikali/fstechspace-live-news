"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Menu,
  X,
  Search,
  Radio,
  ChevronDown,
} from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Technology", href: "/category/technology" },
  { name: "Startups", href: "/category/startups" },
  { name: "Innovation", href: "/category/innovation" },
  { name: "Business", href: "/category/business" },
  { name: "Science", href: "/category/science" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const today = new Intl.DateTimeFormat("en-KE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      {/* Top information bar */}
      <div className="border-b border-slate-200 bg-slate-950 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-2 font-semibold uppercase tracking-wider text-red-400">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-red-500" />
              </span>
              Live News
            </span>

            <span className="hidden text-slate-600 sm:inline">|</span>

            <span className="hidden text-slate-300 sm:inline">
              Technology. Innovation. The Future.
            </span>
          </div>

          <span className="text-slate-300">{today}</span>
        </div>
      </div>

      {/* Main brand section */}
      <div className="border-b border-slate-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <Link href="/" className="group flex min-w-0 items-center gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center bg-slate-950 text-white">
              <Radio size={23} strokeWidth={2} />
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
                FS<span className="text-red-600">Tech</span>Space TV
              </h1>

              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-500 sm:text-xs">
                Technology · News & Insights
              </p>
            </div>
          </Link>

          {/* Desktop actions */}
          <div className="hidden items-center gap-5 md:flex">
            <Link
              href="/search"
              aria-label="Search news"
              className="text-slate-600 transition hover:text-red-600"
            >
              <Search size={21} />
            </Link>

            <Link
              href="/live"
              className="flex items-center gap-2 bg-red-600 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-red-700"
            >
              <Radio size={15} />
              Watch Live
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex size-10 items-center justify-center text-slate-800 hover:bg-slate-100 md:hidden"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Desktop navigation */}
      <nav
        aria-label="Main navigation"
        className="hidden border-b border-slate-200 md:block"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="border-b-2 border-transparent py-4 text-sm font-semibold text-slate-700 transition hover:border-red-600 hover:text-red-600"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <Link
            href="/latest"
            className="flex items-center gap-1 py-4 text-xs font-bold uppercase tracking-wider text-red-600 hover:text-red-700"
          >
            Latest Updates
            <ChevronDown size={14} className="-rotate-90" />
          </Link>
        </div>
      </nav>

      {/* Mobile navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-b border-slate-200 bg-white px-4 py-4 shadow-lg md:hidden"
        >
          <div className="flex flex-col">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-slate-100 py-3 text-sm font-semibold text-slate-700 hover:text-red-600"
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="/search"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 py-3 text-sm font-semibold text-slate-700"
            >
              <Search size={17} />
              Search News
            </Link>

            <Link
              href="/live"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 bg-red-600 px-4 py-3 text-sm font-bold text-white"
            >
              <Radio size={17} />
              Watch Live
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

