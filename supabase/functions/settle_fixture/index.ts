Deno.serve(async () => {
  return Response.json({
    ok: true,
    message:
      "Settlement-stub: roep in productie een Postgres functie aan die bets voor een finale fixture verwerkt, payouts schrijft naar `credit_ledger` en `bet_settlements` invult.",
  });
});
