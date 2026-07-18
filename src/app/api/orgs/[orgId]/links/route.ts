import { NextRequest } from "next/server";
import { authenticateRequest } from "@/lib/auth";
import { successResponse, errorResponse, handleApiError } from "@/lib/api-helpers";
import { MOCK_TRACKED_LINKS } from "@/lib/mock-data";
import { generateId } from "@/lib/utils";
import type { TrackedLink } from "@/types";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ orgId: string }> }
) {
  try {
    const auth = authenticateRequest(request);
    const { orgId } = await params;
    if (auth.orgId !== orgId) return errorResponse("Forbidden", 403);
    return successResponse(MOCK_TRACKED_LINKS.filter((l) => l.orgId === orgId));
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ orgId: string }> }
) {
  try {
    const auth = authenticateRequest(request);
    const { orgId } = await params;
    if (auth.orgId !== orgId) return errorResponse("Forbidden", 403);
    const body = await request.json();
    const shortToken = Math.random().toString(36).slice(2, 7);
    const link: TrackedLink = {
      id: generateId(),
      orgId,
      campaignId: body.campaignId || null,
      customerId: body.customerId || null,
      destinationUrl: body.destinationUrl,
      shortToken,
      clickCount: 0,
      createdAt: new Date(),
    };
    return successResponse(link, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
