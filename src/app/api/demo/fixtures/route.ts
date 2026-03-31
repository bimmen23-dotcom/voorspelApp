import { NextResponse } from "next/server";
import { fixtures } from "@/lib/demo-data";

export async function GET() {
  return NextResponse.json({ fixtures });
}
