import { NextResponse } from "next/server";
import { getPoolLeaderboard } from "@/lib/demo-data";

export async function GET() {
  return NextResponse.json({
    poolId: "oranje-koorts",
    entries: getPoolLeaderboard("oranje-koorts"),
  });
}
