import { SessionBadge } from "@/components/SessionBadge";
import { WeeklyTable } from "@/components/WeeklyTable";
import { getWeeklyStats, type SessionType } from "@/data/schedule";

const SESSION_TYPES: SessionType[] = ["Lecture", "Section"];

export default function HomePage() {
  const { totalDays, totalSessions, totalHours } = getWeeklyStats();

  return (
    <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <header className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            Spring Semester &rsquo;26
          </p>
          <h1 className="mt-3 font-serif text-5xl leading-[0.95] tracking-tight text-ink sm:text-6xl">
            Weekly Timetable
          </h1>
        </div>

        <dl className="flex gap-8 font-mono text-xs sm:text-right">
          <div>
            <dt className="uppercase tracking-[0.14em] text-muted">Days</dt>
            <dd className="mt-1 text-xl text-ink">{totalDays}</dd>
          </div>
          <div>
            <dt className="uppercase tracking-[0.14em] text-muted">Classes</dt>
            <dd className="mt-1 text-xl text-ink">{totalSessions}</dd>
          </div>
          <div>
            <dt className="uppercase tracking-[0.14em] text-muted">Hours</dt>
            <dd className="mt-1 text-xl text-ink">{totalHours}</dd>
          </div>
        </dl>
      </header>

      <WeeklyTable />

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-muted">
        <div className="flex flex-wrap items-center gap-5 uppercase tracking-[0.12em]">
          {SESSION_TYPES.map((type) => (
            <span key={type} className="inline-flex items-center gap-2">
              <SessionBadge type={type} size="sm" />
              {type}
            </span>
          ))}
        </div>

        <span>Select any day or class cell to open its full details.</span>
      </div>
    </section>
  );
}
