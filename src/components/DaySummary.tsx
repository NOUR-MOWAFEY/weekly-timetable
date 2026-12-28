import {
  WEEKLY_SCHEDULE,
  getDayIndex,
  getTimeWindow,
  getTotalHours,
  getTypeBreakdown,
  type DaySchedule,
} from "@/data/schedule";

interface DaySummaryProps {
  day: DaySchedule;
}

export function DaySummary({ day }: DaySummaryProps) {
  const index = String(getDayIndex(day.slug)).padStart(2, "0");
  const totalDays = String(WEEKLY_SCHEDULE.length).padStart(2, "0");
  const totalHours = getTotalHours(day.sessions);
  const window = getTimeWindow(day.sessions);
  const breakdown = getTypeBreakdown(day.sessions);

  return (
    <header className="border-b border-line pb-8">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
        <span>
          Day {index} / {totalDays}
        </span>
        <span>
          {day.sessions.length} classes &middot; {totalHours} hrs &middot;{" "}
          {breakdown}
        </span>
      </div>

      <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <h1 className="font-serif text-6xl leading-[0.95] tracking-tight text-ink sm:text-7xl">
          {day.name}
        </h1>
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent">
          {window}
        </p>
      </div>
    </header>
  );
}
