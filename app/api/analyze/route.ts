import { NextRequest, NextResponse } from "next/server";
import { analyzeText } from "@/lib/analyzeRisk";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const message: string = body.message ?? "";

    if (!message.trim()) {
      return NextResponse.json(
        { flags: [], score: 0, tone: "NEUTRAL" },
        { status: 200 }
      );
    }

    const result = analyzeText(message);
    return NextResponse.json(result, { status: 200 });
  } catch {
    return NextResponse.json(
      { flags: [], score: 0, tone: "NEUTRAL" },
      { status: 400 }
    );
  }
}
