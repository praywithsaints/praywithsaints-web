"use client";

import { useState, ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import Logo from "./Logo";
import { NAV } from "./nav";

export default function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const current = NAV.find((n) => pathname === n.href || pathname.startsWith(n.href + "/"));
  const title = current?.label ?? "Pray with Saints";

  return (
    <div className="flex min-h-screen flex-col">
      {/* Top bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 bg-brand px-4 text-white shadow-sm">
        <button
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="-ml-1 rounded p-1.5 hover:bg-white/10"
        >
          <Menu size={24} />
        </button>
        <span className="truncate text-lg font-semibold">{title}</span>
      </header>

      {/* Main content — centered with a comfortable reading width on larger screens */}
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-5 tablet:px-6 desktop:max-w-4xl">
        {children}
      </main>

      {/* Drawer (slide-in on every screen size) */}
      <div className={`fixed inset-0 z-40 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          className={`absolute left-0 top-0 flex h-full w-[300px] max-w-[85%] flex-col bg-card shadow-xl transition-transform duration-200 ${open ? "translate-x-0" : "-translate-x-full"}`}
        >
          {/* Sticky branded header */}
          <div className="flex items-center justify-center bg-brand px-4 pb-2 pt-4">
            <Logo width={210} />
          </div>

          {/* Scrollable nav */}
          <nav className="flex-1 overflow-y-auto px-2 py-2">
            {NAV.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`mb-0.5 flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-semibold transition-colors ${
                    active ? "bg-paper text-brand-dark" : "text-ink hover:bg-paper"
                  }`}
                >
                  <span className="flex w-6 justify-center text-current">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </aside>
      </div>
    </div>
  );
}
