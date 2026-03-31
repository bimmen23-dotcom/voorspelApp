# VoorspelApp

Mobiele webapp voor voetbalpoules met pool-lokale credits, side-bets, leaderboard en comeback-challenges.

## Wat er in deze repo zit

- `Next.js 16 + TypeScript + Tailwind CSS 4`
- Demo UI voor:
  - dashboard
  - onboarding / auth setup
  - pool-overzicht
  - pool detail
  - challenges
  - admin dashboard
  - fixture-overzicht
- Domeinlogica voor:
  - payouts op basis van multiplier snapshots
  - challenge approval threshold
  - challenge credit cap van 500
  - leaderboard uit de credit ledger
- Supabase-ready assets:
  - database migratie
  - environment template
  - edge function stubs voor fixtures sync en settlement

## Starten

1. Installeer dependencies:

```bash
npm install
```

2. Kopieer de env template:

```bash
cp .env.example .env.local
```

3. Start de app:

```bash
npm run dev
```

Open daarna [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` start de app
- `npm run lint` draait ESLint
- `npm run test` draait de domeintests
- `npm run build` maakt een production build

## Supabase

De live Supabase-koppeling is optioneel gehouden. Als je projectgegevens nog niet ingevuld zijn, draait de UI gewoon in demo-modus.

Belangrijke backendbestanden:

- `supabase/migrations/202603311520_initial_schema.sql`
- `supabase/functions/sync_fixtures/index.ts`
- `supabase/functions/lock_markets/index.ts`
- `supabase/functions/settle_fixture/index.ts`

## Volgende stap naar productie

- demo data vervangen door echte Supabase queries
- auth flow koppelen aan Supabase Auth
- proof uploads naar Supabase Storage sturen
- fixtures en uitslagen periodiek syncen via API-Football
- bookmaker-odds later als aparte odds-provider module toevoegen
