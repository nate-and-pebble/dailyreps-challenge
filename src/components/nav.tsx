"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Flame, Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "The Challenge" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/feed", label: "Live Feed" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/progress-wall", label: "Progress Wall" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg tracking-tight">
          <Flame className="h-5 w-5 text-coral" />
          <span>
            DAILY REPS <span className="text-electric font-light">| The Last 100</span>
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "text-electric bg-electric/10"
                  : "text-muted hover:text-foreground hover:bg-surface-light"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/dashboard"
            className="ml-3 px-4 py-2 rounded-lg bg-electric text-white text-sm font-semibold hover:bg-electric-dark transition-colors"
          >
            Check In
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-muted hover:text-foreground"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-border bg-background px-4 pb-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`block py-3 text-sm font-medium border-b border-border last:border-0 ${
                pathname === link.href ? "text-electric" : "text-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/dashboard"
            onClick={() => setOpen(false)}
            className="mt-3 block w-full text-center px-4 py-3 rounded-lg bg-electric text-white text-sm font-semibold"
          >
            Check In Today
          </Link>
        </div>
      )}
    </nav>
  );
}
