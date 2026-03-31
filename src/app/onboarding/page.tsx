import { AppShell } from "@/components/app-shell";
import { SectionCard } from "@/components/section-card";
import { hasSupabaseEnv } from "@/lib/supabase/client";

export default function OnboardingPage() {
  return (
    <AppShell
      title="Login en onboarding voor Supabase Auth"
      description="V1 gebruikt email magic links als laagdrempelige login. Elke gebruiker heeft één account, maar zijn credits en competitie staan altijd per pool los opgeslagen."
    >
      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <SectionCard
          eyebrow="Flow"
          title="Onboarding in vier stappen"
          description="De app is opgezet voor Supabase Auth met een simpele eerste ervaring die later kan uitbreiden naar social sign-in of team invites."
        >
          <ol className="grid gap-4 md:grid-cols-2">
            {[
              "Voer je e-mail in en ontvang een magic link.",
              "Maak je profiel compleet met naam en avatar.",
              "Join een publieke pool of gebruik een invite code voor private pools.",
              "Ontvang automatisch 1000 credits in iedere nieuwe pool waar je lid van wordt.",
            ].map((step, index) => (
              <li key={step} className="rounded-[24px] bg-slate-950 p-5 text-white">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
                  Stap {index + 1}
                </p>
                <p className="mt-3 text-lg font-semibold">{step}</p>
              </li>
            ))}
          </ol>
        </SectionCard>

        <SectionCard
          eyebrow="Config"
          title="Environment status"
          description="De Supabase client is al voorbereid. Zodra je project-url en anon key zijn ingevuld, kan de demo-laag stap voor stap vervangen worden door live queries."
        >
          <div className="rounded-[24px] bg-slate-100 p-5">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
              NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_ANON_KEY
            </p>
            <p className="mt-3 text-2xl font-semibold text-slate-950">
              {hasSupabaseEnv ? "Ingevuld" : "Nog niet ingevuld"}
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Gebruik het `.env.example` bestand als startpunt. De SQL migratie in
              `supabase/migrations` zet alle tabellen, policies en hulpfuncties klaar.
            </p>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
