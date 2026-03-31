export type PoolVisibility = "public" | "private";
export type MemberRole = "owner" | "admin" | "member";
export type FixtureStatus = "upcoming" | "live" | "final";
export type MarketType = "1x2" | "exact_score";
export type ChallengeStatus = "pending" | "approved" | "rejected";

export type Profile = {
  id: string;
  fullName: string;
  email: string;
  avatar: string;
};

export type PoolMember = {
  profileId: string;
  poolId: string;
  role: MemberRole;
  currentCredits: number;
  challengeCreditsEarned: number;
  wins: number;
};

export type Pool = {
  id: string;
  name: string;
  description: string;
  visibility: PoolVisibility;
  inviteCode: string;
  ownerProfileId: string;
  tournamentId: string;
  memberCount: number;
  bonusPolicy: string;
};

export type Tournament = {
  id: string;
  name: string;
  season: string;
  location: string;
  phase: string;
};

export type MarketOption = {
  code: string;
  label: string;
  multiplier: number;
};

export type FixtureMarket = {
  id: string;
  fixtureId: string;
  type: MarketType;
  closesAt: string;
  options: MarketOption[];
  maxStake: number;
};

export type Fixture = {
  id: string;
  tournamentId: string;
  kickoffAt: string;
  status: FixtureStatus;
  homeTeam: string;
  awayTeam: string;
  venue: string;
  score?: {
    home: number;
    away: number;
  };
  markets: FixtureMarket[];
};

export type Bet = {
  id: string;
  poolId: string;
  fixtureId: string;
  profileId: string;
  marketType: MarketType;
  selectionCode: string;
  stake: number;
  multiplierSnapshot: number;
  status: "open" | "won" | "lost";
  payout?: number;
};

export type CreditLedgerEntry = {
  id: string;
  poolId: string;
  profileId: string;
  type:
    | "seed_credits"
    | "bet_stake"
    | "bet_payout"
    | "challenge_reward"
    | "admin_adjustment";
  amount: number;
  createdAt: string;
  note: string;
};

export type ChallengeTemplate = {
  id: string;
  poolId: string;
  title: string;
  description: string;
  rewardCredits: number;
  verificationMode: "proof_upload" | "proof_upload_and_vote";
};

export type ChallengeVote = {
  profileId: string;
  approved: boolean;
};

export type ChallengeSubmission = {
  id: string;
  poolId: string;
  challengeTemplateId: string;
  profileId: string;
  title: string;
  proofLabel: string;
  submittedAt: string;
  rewardCredits: number;
  status: ChallengeStatus;
  votes: ChallengeVote[];
};

export type AdminAuditEntry = {
  id: string;
  poolId: string;
  actorProfileId: string;
  action: string;
  details: string;
  createdAt: string;
};

export type PoolBundle = {
  pool: Pool;
  tournament: Tournament;
  members: PoolMember[];
  fixtures: Fixture[];
  bets: Bet[];
  ledger: CreditLedgerEntry[];
  challenges: ChallengeTemplate[];
  challengeSubmissions: ChallengeSubmission[];
  adminAudit: AdminAuditEntry[];
};
