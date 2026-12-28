"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WEEKLY_SCHEDULE } from "@/data/schedule";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 py-4 font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:text-accent"
        >
          <span className="h-2 w-2 bg-accent" aria-hidden="true" />
          <span>Timetable</span>
          <span className="hidden text-muted sm:inline">/ S26</span>
        </Link>

        <div className="flex items-center gap-4 overflow-x-auto sm:gap-6">
          <Link
            href="/"
            className={`border-b-2 py-4 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
              pathname === "/"
                ? "border-accent text-ink"
                : "border-transparent text-muted hover:text-ink"
            }`}
          >
            Index
          </Link>

          {WEEKLY_SCHEDULE.map((day) => {
            const href = `/${day.slug}`;
            const isActive = pathname === href;

            return (
              <Link
                key={day.slug}
                href={href}
                className={`border-b-2 py-4 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? "border-accent text-ink"
                    : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {day.shortName}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
