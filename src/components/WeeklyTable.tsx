import Link from "next/link";
import { SessionBadge } from "@/components/SessionBadge";
import {
  TIME_PERIODS,
  WEEKLY_SCHEDULE,
  getSessionForPeriod,
  getTotalHours,
} from "@/data/schedule";

export function WeeklyTable() {
  return (
    <div className="overflow-x-auto border border-line bg-canvas">
      <table className="w-full min-w-[820px] table-fixed border-collapse text-left">
        <thead>
          <tr className="border-b border-line bg-surface">
            <th className="w-[124px] border-r border-line px-4 py-4 align-bottom font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
              Time
            </th>

            {WEEKLY_SCHEDULE.map((day) => {
              const hours = getTotalHours(day.sessions);
              return (
                <th
                  key={day.slug}
                  className="border-r border-line p-0 align-top font-normal last:border-r-0"
                >
                  <Link
                    href={`/${day.slug}`}
                    className="group block px-4 py-4 transition-colors hover:bg-[#1d1c19]"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-serif text-2xl leading-none text-ink transition-colors group-hover:text-accent">
                        {day.name}
                      </span>
                      <span className="font-mono text-xs text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent">
                        &rarr;
                      </span>
                    </div>
                    <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      {day.sessions.length} cls &middot; {hours}h
                    </p>
                  </Link>
                </th>
              );
            })}
          </tr>
        </thead>

        <tbody>
          {TIME_PERIODS.map((period) => (
            <tr key={period.number} className="border-b border-line last:border-b-0">
              <th
                scope="row"
                className="border-r border-line bg-surface/50 px-4 py-5 align-top font-mono font-normal"
              >
                <span className="text-[10px] uppercase tracking-[0.16em] text-accent">
                  {period.label}
                </span>
                <div className="mt-1 text-sm font-medium text-ink">
                  {period.startTime}
                </div>
                <div className="text-xs text-muted">{period.endTime}</div>
              </th>

              {WEEKLY_SCHEDULE.map((day) => {
                const session = getSessionForPeriod(day, period.number);

                if (!session) {
                  return (
                    <td
                      key={`${day.slug}-${period.number}`}
                      className="border-r border-line px-4 py-5 align-middle last:border-r-0"
                    >
                      <span className="font-mono text-xs text-line">&mdash;</span>
                    </td>
                  );
                }

                return (
                  <td
                    key={session.id}
                    className="border-r border-line p-0 align-top last:border-r-0"
                  >
                    <Link
                      href={`/${day.slug}`}
                      className="group flex h-full min-h-[126px] flex-col justify-between p-4 transition-colors hover:bg-surface"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-muted">
                            {session.code}
                          </span>
                          <SessionBadge type={session.type} size="sm" />
                        </div>

                        <p className="mt-2.5 text-sm font-medium leading-snug text-ink transition-colors group-hover:text-accent">
                          {session.subject}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 font-mono text-[11px] text-muted">
                        <span className="truncate">{session.room}</span>
                      </div>
                    </Link>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
