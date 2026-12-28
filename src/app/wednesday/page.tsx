import Link from "next/link";
import type { Metadata } from "next";
import { getDaySchedule } from "@/data/schedule";
import { DaySummary } from "@/components/DaySummary";
import { LectureCard } from "@/components/LectureCard";
import { DayPagination } from "@/components/DayPagination";

export const metadata: Metadata = {
  title: "Wednesday",
};

export default function WednesdayPage() {
  const day = getDaySchedule("wednesday");

  return (
    <section className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <Link
        href="/"
        className="mb-8 inline-block font-mono text-[11px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-accent"
      >
        &larr; All days
      </Link>

      <DaySummary day={day} />

      <div>
        {day.sessions.map((session) => (
          <LectureCard key={session.id} session={session} />
        ))}
      </div>

      <DayPagination currentSlug={day.slug} />
    </section>
  );
}
