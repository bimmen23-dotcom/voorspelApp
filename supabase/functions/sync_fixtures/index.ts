import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const API_FOOTBALL_BASE_URL =
  Deno.env.get("API_FOOTBALL_BASE_URL") ?? "https://v3.football.api-sports.io";

type ApiFootballFixture = {
  fixture: {
    id: number;
    date: string;
    status: {
      short: string;
    };
    venue?: {
      name?: string | null;
    } | null;
  };
  teams: {
    home: {
      name: string;
    };
    away: {
      name: string;
    };
  };
  goals: {
    home: number | null;
    away: number | null;
  };
};

Deno.serve(async () => {
  const apiKey = Deno.env.get("API_FOOTBALL_KEY");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!apiKey || !supabaseUrl || !serviceRoleKey) {
    return Response.json({
      ok: false,
      message:
        "Fixture sync draait nog in stub-modus. Vul API_FOOTBALL_KEY, SUPABASE_URL en SUPABASE_SERVICE_ROLE_KEY in om live te syncen.",
    });
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey);
  const response = await fetch(
    `${API_FOOTBALL_BASE_URL}/fixtures?league=1&season=2026`,
    {
      headers: {
        "x-apisports-key": apiKey,
      },
    },
  );

  const payload = await response.json();
  const fixtures: ApiFootballFixture[] = Array.isArray(payload.response)
    ? payload.response
    : [];

  await Promise.all(
    fixtures.slice(0, 20).map(async (fixture) => {
      await supabase.from("fixtures").upsert({
        external_fixture_id: String(fixture.fixture.id),
        kickoff_at: fixture.fixture.date,
        status:
          fixture.fixture.status.short === "FT"
            ? "final"
            : fixture.fixture.status.short === "NS"
              ? "upcoming"
              : "live",
        home_team: fixture.teams.home.name,
        away_team: fixture.teams.away.name,
        venue: fixture.fixture.venue?.name ?? null,
        home_score: fixture.goals.home,
        away_score: fixture.goals.away,
      });
    }),
  );

  return Response.json({
    ok: true,
    synced: fixtures.length,
  });
});
