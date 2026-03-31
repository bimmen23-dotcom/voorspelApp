import {
  type AdminAuditEntry,
  type Bet,
  type ChallengeSubmission,
  type ChallengeTemplate,
  type CreditLedgerEntry,
  type Fixture,
  type Pool,
  type PoolBundle,
  type PoolMember,
  type Profile,
  type Tournament,
} from "@/lib/domain";
import { getLeaderboard } from "@/lib/scoring";

export const currentUserId = "user-milan";

export const profiles: Profile[] = [
  {
    id: "user-milan",
    fullName: "Milan de Groot",
    email: "milan@example.com",
    avatar: "MD",
  },
  {
    id: "user-lotte",
    fullName: "Lotte Visser",
    email: "lotte@example.com",
    avatar: "LV",
  },
  {
    id: "user-youssef",
    fullName: "Youssef Benaissa",
    email: "youssef@example.com",
    avatar: "YB",
  },
  {
    id: "user-emma",
    fullName: "Emma van Dijk",
    email: "emma@example.com",
    avatar: "EV",
  },
];

export const tournaments: Tournament[] = [
  {
    id: "world-cup-2026",
    name: "FIFA World Cup",
    season: "2026",
    location: "VS / Canada / Mexico",
    phase: "Groepsfase",
  },
];

export const pools: Pool[] = [
  {
    id: "oranje-koorts",
    name: "Oranje Koorts",
    description:
      "Competitieve vriendenpoule voor het WK met slimme boosts, score-sidebets en comeback-challenges.",
    visibility: "private",
    inviteCode: "ORANJE26",
    ownerProfileId: "user-milan",
    tournamentId: "world-cup-2026",
    memberCount: 4,
    bonusPolicy: "Admin mag team boosts en challenge-beloningen instellen.",
  },
  {
    id: "wereld-open",
    name: "Wereld Open Pool",
    description:
      "Publieke demo-poule om het leaderboard, open joinflow en centrale odds te laten zien.",
    visibility: "public",
    inviteCode: "WORLDOPEN",
    ownerProfileId: "user-lotte",
    tournamentId: "world-cup-2026",
    memberCount: 4,
    bonusPolicy: "Publiek joinbaar met admin-gestuurde moderatie.",
  },
];

export const poolMembers: PoolMember[] = [
  {
    poolId: "oranje-koorts",
    profileId: "user-milan",
    role: "owner",
    currentCredits: 1120,
    challengeCreditsEarned: 150,
    wins: 3,
  },
  {
    poolId: "oranje-koorts",
    profileId: "user-lotte",
    role: "admin",
    currentCredits: 1280,
    challengeCreditsEarned: 80,
    wins: 4,
  },
  {
    poolId: "oranje-koorts",
    profileId: "user-youssef",
    role: "member",
    currentCredits: 930,
    challengeCreditsEarned: 200,
    wins: 2,
  },
  {
    poolId: "oranje-koorts",
    profileId: "user-emma",
    role: "member",
    currentCredits: 860,
    challengeCreditsEarned: 300,
    wins: 1,
  },
  {
    poolId: "wereld-open",
    profileId: "user-milan",
    role: "member",
    currentCredits: 1000,
    challengeCreditsEarned: 0,
    wins: 0,
  },
  {
    poolId: "wereld-open",
    profileId: "user-lotte",
    role: "owner",
    currentCredits: 1210,
    challengeCreditsEarned: 50,
    wins: 3,
  },
  {
    poolId: "wereld-open",
    profileId: "user-youssef",
    role: "member",
    currentCredits: 970,
    challengeCreditsEarned: 0,
    wins: 1,
  },
  {
    poolId: "wereld-open",
    profileId: "user-emma",
    role: "member",
    currentCredits: 890,
    challengeCreditsEarned: 120,
    wins: 1,
  },
];

export const fixtures: Fixture[] = [
  {
    id: "fixture-ned-jpn",
    tournamentId: "world-cup-2026",
    kickoffAt: "2026-06-14T19:00:00.000Z",
    status: "upcoming",
    homeTeam: "Nederland",
    awayTeam: "Japan",
    venue: "Amsterdam Fan Dome",
    markets: [
      {
        id: "market-ned-jpn-1x2",
        fixtureId: "fixture-ned-jpn",
        type: "1x2",
        closesAt: "2026-06-14T19:00:00.000Z",
        maxStake: 300,
        options: [
          { code: "home", label: "Nederland wint", multiplier: 1.9 },
          { code: "draw", label: "Gelijkspel", multiplier: 3.2 },
          { code: "away", label: "Japan wint", multiplier: 3.9 },
        ],
      },
      {
        id: "market-ned-jpn-score",
        fixtureId: "fixture-ned-jpn",
        type: "exact_score",
        closesAt: "2026-06-14T19:00:00.000Z",
        maxStake: 120,
        options: [
          { code: "2-1", label: "2-1", multiplier: 7.5 },
          { code: "1-1", label: "1-1", multiplier: 6.8 },
          { code: "0-1", label: "0-1", multiplier: 9.4 },
        ],
      },
    ],
  },
  {
    id: "fixture-bra-usa",
    tournamentId: "world-cup-2026",
    kickoffAt: "2026-06-14T22:00:00.000Z",
    status: "live",
    homeTeam: "Brazilië",
    awayTeam: "Verenigde Staten",
    venue: "Mexico City Arena",
    score: { home: 1, away: 0 },
    markets: [
      {
        id: "market-bra-usa-1x2",
        fixtureId: "fixture-bra-usa",
        type: "1x2",
        closesAt: "2026-06-14T22:00:00.000Z",
        maxStake: 300,
        options: [
          { code: "home", label: "Brazilië wint", multiplier: 1.7 },
          { code: "draw", label: "Gelijkspel", multiplier: 3.6 },
          { code: "away", label: "VS wint", multiplier: 4.4 },
        ],
      },
    ],
  },
  {
    id: "fixture-fra-mex",
    tournamentId: "world-cup-2026",
    kickoffAt: "2026-06-13T18:00:00.000Z",
    status: "final",
    homeTeam: "Frankrijk",
    awayTeam: "Mexico",
    venue: "Montreal Centre",
    score: { home: 2, away: 1 },
    markets: [
      {
        id: "market-fra-mex-1x2",
        fixtureId: "fixture-fra-mex",
        type: "1x2",
        closesAt: "2026-06-13T18:00:00.000Z",
        maxStake: 300,
        options: [
          { code: "home", label: "Frankrijk wint", multiplier: 1.8 },
          { code: "draw", label: "Gelijkspel", multiplier: 3.4 },
          { code: "away", label: "Mexico wint", multiplier: 4.6 },
        ],
      },
      {
        id: "market-fra-mex-score",
        fixtureId: "fixture-fra-mex",
        type: "exact_score",
        closesAt: "2026-06-13T18:00:00.000Z",
        maxStake: 100,
        options: [
          { code: "2-1", label: "2-1", multiplier: 7.1 },
          { code: "1-0", label: "1-0", multiplier: 6.0 },
          { code: "2-0", label: "2-0", multiplier: 8.5 },
        ],
      },
    ],
  },
];

export const bets: Bet[] = [
  {
    id: "bet-1",
    poolId: "oranje-koorts",
    fixtureId: "fixture-fra-mex",
    profileId: "user-milan",
    marketType: "1x2",
    selectionCode: "home",
    stake: 100,
    multiplierSnapshot: 1.8,
    status: "won",
    payout: 180,
  },
  {
    id: "bet-2",
    poolId: "oranje-koorts",
    fixtureId: "fixture-fra-mex",
    profileId: "user-milan",
    marketType: "exact_score",
    selectionCode: "2-1",
    stake: 40,
    multiplierSnapshot: 7.1,
    status: "won",
    payout: 284,
  },
  {
    id: "bet-3",
    poolId: "oranje-koorts",
    fixtureId: "fixture-ned-jpn",
    profileId: "user-milan",
    marketType: "1x2",
    selectionCode: "home",
    stake: 150,
    multiplierSnapshot: 1.9,
    status: "open",
  },
  {
    id: "bet-4",
    poolId: "oranje-koorts",
    fixtureId: "fixture-ned-jpn",
    profileId: "user-milan",
    marketType: "exact_score",
    selectionCode: "2-1",
    stake: 30,
    multiplierSnapshot: 7.5,
    status: "open",
  },
];

export const creditLedger: CreditLedgerEntry[] = [
  {
    id: "ledger-1",
    poolId: "oranje-koorts",
    profileId: "user-milan",
    type: "seed_credits",
    amount: 1000,
    createdAt: "2026-05-28T09:00:00.000Z",
    note: "Startsaldo voor nieuwe deelnemer",
  },
  {
    id: "ledger-2",
    poolId: "oranje-koorts",
    profileId: "user-milan",
    type: "bet_stake",
    amount: -100,
    createdAt: "2026-06-12T19:10:00.000Z",
    note: "1X2 inzet op Frankrijk - Mexico",
  },
  {
    id: "ledger-3",
    poolId: "oranje-koorts",
    profileId: "user-milan",
    type: "bet_stake",
    amount: -40,
    createdAt: "2026-06-12T19:15:00.000Z",
    note: "Exacte score side-bet 2-1",
  },
  {
    id: "ledger-4",
    poolId: "oranje-koorts",
    profileId: "user-milan",
    type: "bet_payout",
    amount: 180,
    createdAt: "2026-06-13T20:00:00.000Z",
    note: "Correcte 1X2 settlement",
  },
  {
    id: "ledger-5",
    poolId: "oranje-koorts",
    profileId: "user-milan",
    type: "bet_payout",
    amount: 284,
    createdAt: "2026-06-13T20:00:00.000Z",
    note: "Correcte exacte-score settlement",
  },
  {
    id: "ledger-6",
    poolId: "oranje-koorts",
    profileId: "user-milan",
    type: "challenge_reward",
    amount: 150,
    createdAt: "2026-06-10T07:00:00.000Z",
    note: "5 km run challenge goedgekeurd",
  },
  {
    id: "ledger-7",
    poolId: "oranje-koorts",
    profileId: "user-milan",
    type: "bet_stake",
    amount: -150,
    createdAt: "2026-06-14T15:00:00.000Z",
    note: "Nederland wint tegen Japan",
  },
  {
    id: "ledger-8",
    poolId: "oranje-koorts",
    profileId: "user-milan",
    type: "bet_stake",
    amount: -30,
    createdAt: "2026-06-14T15:01:00.000Z",
    note: "Exacte score 2-1",
  },
  {
    id: "ledger-9",
    poolId: "oranje-koorts",
    profileId: "user-lotte",
    type: "seed_credits",
    amount: 1000,
    createdAt: "2026-05-28T09:00:00.000Z",
    note: "Startsaldo voor nieuwe deelnemer",
  },
  {
    id: "ledger-10",
    poolId: "oranje-koorts",
    profileId: "user-lotte",
    type: "bet_payout",
    amount: 200,
    createdAt: "2026-06-13T20:00:00.000Z",
    note: "Settlement Frankrijk - Mexico",
  },
  {
    id: "ledger-11",
    poolId: "oranje-koorts",
    profileId: "user-lotte",
    type: "challenge_reward",
    amount: 80,
    createdAt: "2026-06-11T08:00:00.000Z",
    note: "Mobility challenge",
  },
  {
    id: "ledger-12",
    poolId: "oranje-koorts",
    profileId: "user-youssef",
    type: "seed_credits",
    amount: 1000,
    createdAt: "2026-05-28T09:00:00.000Z",
    note: "Startsaldo voor nieuwe deelnemer",
  },
  {
    id: "ledger-13",
    poolId: "oranje-koorts",
    profileId: "user-youssef",
    type: "bet_stake",
    amount: -270,
    createdAt: "2026-06-14T14:00:00.000Z",
    note: "Open inzetten speeldag 2",
  },
  {
    id: "ledger-14",
    poolId: "oranje-koorts",
    profileId: "user-youssef",
    type: "challenge_reward",
    amount: 200,
    createdAt: "2026-06-09T07:00:00.000Z",
    note: "Sprint challenge",
  },
  {
    id: "ledger-15",
    poolId: "oranje-koorts",
    profileId: "user-emma",
    type: "seed_credits",
    amount: 1000,
    createdAt: "2026-05-28T09:00:00.000Z",
    note: "Startsaldo voor nieuwe deelnemer",
  },
  {
    id: "ledger-16",
    poolId: "oranje-koorts",
    profileId: "user-emma",
    type: "challenge_reward",
    amount: 300,
    createdAt: "2026-06-08T07:00:00.000Z",
    note: "Drie challenges samengevoegd",
  },
  {
    id: "ledger-17",
    poolId: "oranje-koorts",
    profileId: "user-emma",
    type: "bet_stake",
    amount: -440,
    createdAt: "2026-06-14T13:00:00.000Z",
    note: "Hoge inzet op underdogs",
  },
];

export const challengeTemplates: ChallengeTemplate[] = [
  {
    id: "challenge-run-5k",
    poolId: "oranje-koorts",
    title: "Loop 5 kilometer",
    description:
      "Upload een screenshot of activiteit met afstand, tijd en datum. Vereist minimaal 50% goedkeuring.",
    rewardCredits: 150,
    verificationMode: "proof_upload_and_vote",
  },
  {
    id: "challenge-cycle",
    poolId: "oranje-koorts",
    title: "Fietsrit van 20 kilometer",
    description:
      "Gebruik een Strava- of Garmin-export als bewijs. Admin kan reward aanpassen als de rit onduidelijk is.",
    rewardCredits: 100,
    verificationMode: "proof_upload_and_vote",
  },
  {
    id: "challenge-trivia",
    poolId: "oranje-koorts",
    title: "Voetbalquiz van de week",
    description:
      "Admin publiceert een quizvraag. Goed antwoord en goedkeuring leveren bonuscredits op.",
    rewardCredits: 75,
    verificationMode: "proof_upload_and_vote",
  },
];

export const challengeSubmissions: ChallengeSubmission[] = [
  {
    id: "submission-1",
    poolId: "oranje-koorts",
    challengeTemplateId: "challenge-run-5k",
    profileId: "user-milan",
    title: "Ochtendrun door het Vondelpark",
    proofLabel: "strava-run-2026-06-10.png",
    submittedAt: "2026-06-10T06:10:00.000Z",
    rewardCredits: 150,
    status: "approved",
    votes: [
      { profileId: "user-lotte", approved: true },
      { profileId: "user-youssef", approved: true },
    ],
  },
  {
    id: "submission-2",
    poolId: "oranje-koorts",
    challengeTemplateId: "challenge-cycle",
    profileId: "user-emma",
    title: "Avondrit naar de duinen",
    proofLabel: "cycle-proof.jpg",
    submittedAt: "2026-06-14T07:45:00.000Z",
    rewardCredits: 100,
    status: "pending",
    votes: [{ profileId: "user-lotte", approved: true }],
  },
];

export const adminAudit: AdminAuditEntry[] = [
  {
    id: "audit-1",
    poolId: "oranje-koorts",
    actorProfileId: "user-milan",
    action: "bonus_boost_updated",
    details: "Nederland boost verhoogd naar 2.1x voor speeldag 2.",
    createdAt: "2026-06-14T09:00:00.000Z",
  },
  {
    id: "audit-2",
    poolId: "oranje-koorts",
    actorProfileId: "user-milan",
    action: "challenge_override",
    details: "Emma kreeg 50 credits terug na bewijscontrole door admin.",
    createdAt: "2026-06-12T17:10:00.000Z",
  },
];

export function getProfile(profileId: string) {
  return profiles.find((profile) => profile.id === profileId);
}

export function getPoolBundle(poolId: string): PoolBundle | undefined {
  const pool = pools.find((entry) => entry.id === poolId);

  if (!pool) {
    return undefined;
  }

  return {
    pool,
    tournament: tournaments.find((entry) => entry.id === pool.tournamentId)!,
    members: poolMembers.filter((member) => member.poolId === poolId),
    fixtures,
    bets: bets.filter((bet) => bet.poolId === poolId),
    ledger: creditLedger.filter((entry) => entry.poolId === poolId),
    challenges: challengeTemplates.filter(
      (challenge) => challenge.poolId === poolId,
    ),
    challengeSubmissions: challengeSubmissions.filter(
      (submission) => submission.poolId === poolId,
    ),
    adminAudit: adminAudit.filter((entry) => entry.poolId === poolId),
  };
}

export function getPoolLeaderboard(poolId: string) {
  const bundle = getPoolBundle(poolId);

  if (!bundle) {
    return [];
  }

  return getLeaderboard(bundle.members, bundle.ledger, poolId).map((member) => ({
    ...member,
    profile: getProfile(member.profileId)!,
  }));
}
