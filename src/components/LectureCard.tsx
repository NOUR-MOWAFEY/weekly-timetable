import { SessionBadge } from "@/components/SessionBadge";
import type { Session } from "@/data/schedule";

interface LectureCardProps {
  session: Session;
}

export function LectureCard({ session }: LectureCardProps) {
  return (
    <article className="grid grid-cols-1 gap-6 border-b border-line px-1 py-8 transition-colors hover:bg-surface sm:grid-cols-12 sm:px-3">
      <div className="flex items-baseline justify-between font-mono sm:col-span-3 sm:flex-col sm:justify-start sm:gap-1.5">
        <span className="text-[10px] uppercase tracking-[0.16em] text-accent">
          Period 0{session.period}
        </span>
        <div>
          <span className="text-lg font-medium tracking-tight text-ink">
            {session.startTime}
          </span>
          <span className="ml-2 text-xs text-muted sm:ml-0 sm:block">
            to {session.endTime} &middot; {session.durationHours}h
          </span>
        </div>
      </div>

      <div className="sm:col-span-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <SessionBadge type={session.type} />
          <span className="font-mono text-xs text-muted">{session.code}</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            &middot; {session.type}
          </span>
        </div>

        <h2 className="mt-2.5 font-sans text-2xl font-medium tracking-tight text-ink">
          {session.subject}
        </h2>

        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
          {session.description}
        </p>

        {session.note && (
          <p className="mt-4 border-l-2 border-accent/60 pl-3 font-mono text-xs text-ink/85">
            {session.note}
          </p>
        )}
      </div>

      <dl className="grid grid-cols-2 gap-4 border-t border-line/60 pt-4 text-xs sm:col-span-3 sm:grid-cols-1 sm:content-start sm:border-t-0 sm:pt-0 sm:text-right">
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Location
          </dt>
          <dd className="mt-1 font-mono text-sm text-ink">{session.room}</dd>
          <dd className="mt-0.5 text-muted">{session.building}</dd>
        </div>

        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Instructor
          </dt>
          <dd className="mt-1 text-sm text-ink">{session.instructor}</dd>
          <dd className="mt-0.5 font-mono text-muted">{session.office}</dd>
        </div>
      </dl>
    </article>
  );
}
