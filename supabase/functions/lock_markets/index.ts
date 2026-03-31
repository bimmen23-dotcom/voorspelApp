Deno.serve(async () => {
  return Response.json({
    ok: true,
    message:
      "Gebruik deze edge function als geplande taak rond kickoff. Vervang deze stub door een update die `fixture_markets.is_active = false` zet zodra `closes_at <= now()`.",
  });
});
