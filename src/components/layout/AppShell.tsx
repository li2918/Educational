"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  LayoutDashboard,
  Workflow,
  ClipboardList,
  CalendarClock,
  GraduationCap,
  BellRing,
  Languages,
  Menu,
  X,
} from "lucide-react";
import { Logo } from "./Logo";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", key: "dashboard", icon: LayoutDashboard },
  { href: "/process", key: "process", icon: Workflow },
  { href: "/leads", key: "leads", icon: ClipboardList },
  { href: "/trials", key: "trials", icon: CalendarClock },
  { href: "/students", key: "students", icon: GraduationCap },
  { href: "/renewals", key: "renewals", icon: BellRing },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const { d, locale, toggle } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const NavLinks = () => (
    <nav className="flex flex-col gap-1 px-3">
      {navItems.map(({ href, key, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          onClick={() => setOpen(false)}
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
            isActive(href)
              ? "bg-brand text-white"
              : "text-slate-600 hover:bg-brand-soft hover:text-brand",
          )}
        >
          <Icon size={18} />
          {d.nav[key]}
        </Link>
      ))}
    </nav>
  );

  return (
    <div className="flex min-h-full">
      {/* Sidebar (desktop) */}
      <aside className="hidden w-64 shrink-0 flex-col border-r bg-card lg:flex">
        <BrandBlock />
        <div className="mt-2 flex-1">
          <NavLinks />
        </div>
        <div className="px-5 py-4 text-xs text-muted">{d.common.viewMode}</div>
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setOpen(false)}
          />
          <aside className="absolute left-0 top-0 flex h-full w-64 flex-col bg-card">
            <BrandBlock />
            <div className="mt-2 flex-1">
              <NavLinks />
            </div>
          </aside>
        </div>
      )}

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-card/80 px-4 backdrop-blur">
          <button
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="hidden text-sm text-muted lg:block">{d.tagline}</div>
          <button
            onClick={toggle}
            className="flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-brand-soft hover:text-brand"
          >
            <Languages size={16} />
            {locale === "zh" ? "EN" : "中文"}
          </button>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}

function BrandBlock() {
  const { d } = useI18n();
  return (
    <Link href="/" className="flex items-center gap-3 border-b px-5 py-4">
      <Logo />
      <div className="leading-tight">
        <div className="font-bold text-brand">{d.brand}</div>
        <div className="text-[10px] uppercase tracking-wider text-muted">
          {d.brandSub}
        </div>
      </div>
    </Link>
  );
}
