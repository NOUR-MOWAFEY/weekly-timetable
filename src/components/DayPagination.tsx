import Link from "next/link";
import { getAdjacentDays, type DaySlug } from "@/data/schedule";

interface DayPaginationProps {
  currentSlug: DaySlug;
}

export function DayPagination({ currentSlug }: DayPaginationProps) {
  const { previous, next } = getAdjacentDays(currentSlug);

  return (
    <nav className="mt-12 grid grid-cols-2 border-t border-line">
      <div className="py-6 pr-4">
        {previous && (
          <Link
            href={`/${previous.slug}`}
            className="group inline-flex flex-col gap-1"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors group-hover:text-accent">
              &larr; Previous
            </span>
            <span className="font-serif text-2xl text-ink transition-colors group-hover:text-accent sm:text-3xl">
              {previous.name}
            </span>
          </Link>
        )}
      </div>

      <div className="border-l border-line py-6 pl-4 text-right">
        {next && (
          <Link
            href={`/${next.slug}`}
            className="group inline-flex flex-col items-end gap-1"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors group-hover:text-accent">
              Next &rarr;
            </span>
            <span className="font-serif text-2xl text-ink transition-colors group-hover:text-accent sm:text-3xl">
              {next.name}
            </span>
          </Link>
        )}
      </div>
    </nav>
  );
}
