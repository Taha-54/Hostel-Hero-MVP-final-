// Navbar - Taha
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  isLoggedIn?: boolean;
  userName?: string;
}

const links = [
  { href: "/", label: "Home" },
  { href: "/hostels", label: "Hostels" },
  { href: "/food", label: "Food" },
  { href: "/roommate", label: "Roommates" },
  { href: "/complaints", label: "Complaints" }
];

export function Navbar({ isLoggedIn, userName }: NavbarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const initials = userName
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🏠</span>
          <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-xl font-bold text-transparent font-[var(--font-sora)]">
            HostelHero PK
          </span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <div className="flex items-center gap-4 text-sm font-medium">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative text-slate-600 transition hover:text-slate-900",
                    active && "text-slate-900"
                  )}
                >
                  {link.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-primary" />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label="Notifications"
            >
              <span className="text-lg">🔔</span>
              <span className="absolute right-1 top-1 inline-flex h-2 w-2 rounded-full bg-danger" />
            </button>

            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">
                  {initials ?? "ST"}
                </div>
              </div>
            ) : (
              <>
                <Button asChild variant="outline" size="sm">
                  <Link href="/auth/login">Login</Link>
                </Button>
                <Button asChild size="sm">
                  <Link href="/auth/register">Register</Link>
                </Button>
              </>
            )}
          </div>
        </div>

        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-700 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
        >
          <span className="sr-only">Open menu</span>
          <div className="space-y-1.5">
            <span className="block h-0.5 w-5 rounded-full bg-slate-800" />
            <span className="block h-0.5 w-4 rounded-full bg-slate-800" />
            <span className="block h-0.5 w-3 rounded-full bg-slate-800" />
          </div>
        </button>
      </nav>

      <div
        className={cn(
          "md:hidden origin-top transform border-t border-slate-200 bg-white/95 shadow-sm transition-all duration-200",
          open ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"
        )}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "py-1 text-sm font-medium text-slate-700",
                  active && "text-primary underline"
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="mt-2 flex items-center gap-2">
            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">
                  {initials ?? "ST"}
                </div>
                <span className="text-sm text-slate-700 truncate max-w-[120px]">
                  {userName ?? "Student"}
                </span>
              </div>
            ) : (
              <>
                <Button asChild variant="outline" size="sm" className="flex-1">
                  <Link href="/auth/login">Login</Link>
                </Button>
                <Button asChild size="sm" className="flex-1">
                  <Link href="/auth/register">Register</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

