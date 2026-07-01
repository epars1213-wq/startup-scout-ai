"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bell,
  Binoculars,
  Compass,
  FileText,
  Radar,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  UserRound
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/opportunities", label: "Opportunities", icon: Compass },
  { href: "/pain-point-scanner", label: "Pain Point Scanner", icon: Radar },
  { href: "/competitor-scanner", label: "Competitor Scanner", icon: Binoculars },
  { href: "/reports", label: "Reports", icon: FileText },
  { href: "/watchlist", label: "Watchlist", icon: Star },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen subtle-grid">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-line/70 bg-white/82 px-4 py-5 shadow-[8px_0_30px_rgba(15,23,42,0.04)] backdrop-blur-xl lg:block">
        <Link href="/dashboard" className="flex items-center gap-3 rounded-xl px-2 py-2">
          <span className="flex size-11 items-center justify-center rounded-xl bg-cobalt text-white shadow-lift">
            <Sparkles size={20} />
          </span>
          <span>
            <span className="block text-base font-bold tracking-tight">Startup Scout AI</span>
            <span className="block text-xs text-muted">Opportunity Intelligence</span>
          </span>
        </Link>

        <nav className="mt-8 space-y-1.5">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition duration-200 hover:bg-blue-50 hover:text-cobalt",
                  active && "bg-cobalt text-white shadow-lift hover:bg-cobalt hover:text-white"
                )}
              >
                {active ? <motion.span layoutId="active-nav" className="absolute inset-0 rounded-xl bg-cobalt" /> : null}
                <span className="relative z-10 flex items-center gap-3">
                <Icon size={18} />
                {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-5 left-4 right-4 rounded-xl border border-blue-200/80 bg-blue-50 p-4 text-sm text-blue-950 shadow-soft">
          <div className="flex items-center gap-2 font-semibold">
            <ShieldCheck size={16} />
            Intelligence Mode aktiv
          </div>
          <p className="mt-2 text-xs leading-5 text-blue-900">
            Market Signals, Research Reports und Validation Scores sind fuer lokale Analyse vorbereitet.
          </p>
        </div>
      </aside>

      <header className="sticky top-0 z-20 border-b border-line/70 bg-white/84 px-4 py-3 shadow-[0_10px_30px_rgba(15,23,42,0.04)] backdrop-blur-xl lg:left-72 lg:ml-72">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
            <span className="flex size-9 items-center justify-center rounded-xl bg-cobalt text-white lg:hidden">
              <Sparkles size={18} />
            </span>
            <span className="lg:hidden">Startup Scout AI</span>
            <span className="hidden text-sm font-semibold text-muted lg:inline">Startup Opportunity Terminal</span>
          </Link>
          <nav className="hidden items-center gap-1 xl:flex">
            {navItems.slice(0, 6).map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-cobalt",
                    active && "bg-blue-50 text-cobalt"
                  )}
                >
                  {item.label === "Competitor Scanner" ? "Competitors" : item.label}
                </Link>
              );
            })}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <div className="hidden items-center gap-2 rounded-xl border border-line bg-white px-3 py-2 text-sm text-muted shadow-sm md:flex">
              <Search size={16} />
              <span className="w-36">Search opportunities</span>
            </div>
            <button className="rounded-xl border border-line bg-white p-2.5 text-slate-600 shadow-sm transition hover:border-cobalt/30 hover:text-cobalt">
              <Bell size={17} />
            </button>
            <Link href="/settings" className="flex size-10 items-center justify-center rounded-xl bg-ink text-white shadow-soft">
              <UserRound size={18} />
            </Link>
          </div>
        </div>
        <nav className="mx-auto mt-3 flex max-w-[1400px] gap-2 overflow-x-auto pb-1 lg:hidden">
          {navItems.slice(0, 6).map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "shrink-0 rounded-xl border border-line bg-white px-3 py-2 text-xs font-semibold text-slate-600 shadow-sm",
                  active && "border-cobalt bg-cobalt text-white shadow-lift"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="lg:pl-72">
        <div className="mx-auto max-w-[1400px] px-4 py-7 sm:px-6 lg:px-8">{children}</div>
      </main>
    </div>
  );
}
