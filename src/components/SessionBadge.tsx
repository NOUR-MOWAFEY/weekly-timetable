import type { SessionType } from "@/data/schedule";

export const SESSION_TYPE_META: Record<
  SessionType,
  { label: string; className: string }
> = {
  Lecture: {
    label: "LEC",
    className: "border-[#6f9c82]/55 text-[#86b89b]",
  },
  Section: {
    label: "SEC",
    className: "border-[#5b87b0]/55 text-[#7da8cf]",
  },
};

interface SessionBadgeProps {
  type: SessionType;
  size?: "sm" | "md";
}

export function SessionBadge({ type, size = "md" }: SessionBadgeProps) {
  const { label, className } = SESSION_TYPE_META[type];
  const sizeClass =
    size === "sm"
      ? "px-1.5 py-0.5 text-[9px]"
      : "px-1.5 py-0.5 text-[10px]";

  return (
    <span
      className={`inline-block border font-mono uppercase tracking-[0.14em] ${sizeClass} ${className}`}
    >
      {label}
    </span>
  );
}
