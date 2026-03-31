import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/components/badge";
import { pools } from "@/lib/demo-data";

type AppShellProps = {
  title: string;
  description: string;
  children: ReactNode;
};

const navigation = [
  { href: "/", label: "Dashboard" },
  { href: "/pools", label: "Pools" },
  { href: "/fixtures", label: "Wedstrijden" },
  { href: "/onboarding", label: "Onboarding" },
];

export function AppShell({ title, description, children }: AppShellProps) {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8">
      <header className="overflow-hidden rounded-[32px] border border-white/40 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.28),_transparent_35%),linear-gradient(135deg,#081225,#0f2744_55%,#174b78)] p-6 text-white shadow-[0_30px_120px_-30px_rgba(15,23,42,0.9)]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Badge tone="accent">VoorspelApp v1</Badge>
              <Badge>Supabase-ready</Badge>
              <Badge tone="warning">Demo data actief</Badge>
            </div>
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-100/80">
                Poolbeleving voor vrienden
              </p>
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                {title}
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
                {description}
              </p>
            </div>
          </div>
          <div className="grid gap-3 rounded-[24px] border border-white/10 bg-white/8 p-4 text-sm text-slate-100 backdrop-blur sm:min-w-80">
            <p className="font-semibold text-white">Wat er al in zit</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white/8 p-3">
                <p className="text-2xl font-semibold">{pools.length}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
                  Pools
                </p>
              </div>
              <div className="rounded-2xl bg-white/8 p-3">
                <p className="text-2xl font-semibold">1000</p>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
                  Startcredits
                </p>
              </div>
            </div>
            <p className="text-sm leading-6 text-slate-300">
              Centrale multipliers, score-sidebets, challenge voting en admin
              controls zitten al in de structuur van deze v1.
            </p>
          </div>
        </div>
        <nav className="mt-6 flex flex-wrap gap-3">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/14"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="flex flex-1 flex-col gap-6">{children}</main>
    </div>
  );
}
