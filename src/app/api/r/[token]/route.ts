import { NextRequest, NextResponse } from "next/server";
import { MOCK_TRACKED_LINKS } from "@/lib/mock-data";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;
  const link = MOCK_TRACKED_LINKS.find((l) => l.shortToken === token);

  if (!link) {
    return NextResponse.json({ error: "Link not found" }, { status: 404 });
  }

  return NextResponse.redirect(link.destinationUrl, 302);
}
