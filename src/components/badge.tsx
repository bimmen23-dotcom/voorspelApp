import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  tone?: "neutral" | "accent" | "success" | "warning";
};

const toneClasses: Record<NonNullable<BadgeProps["tone"]>, string> = {
  neutral: "bg-white/10 text-white ring-white/15",
  accent: "bg-cyan-400/15 text-cyan-100 ring-cyan-300/25",
  success: "bg-emerald-400/15 text-emerald-100 ring-emerald-300/25",
  warning: "bg-amber-300/20 text-amber-100 ring-amber-200/30",
};

export function Badge({ children, tone = "neutral" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] ring-1 ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}
