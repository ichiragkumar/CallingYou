import { NextRequest } from "next/server";
import { authenticateRequest } from "@/lib/auth";
import { successResponse, errorResponse, handleApiError } from "@/lib/api-helpers";
import { MOCK_MEMBERS } from "@/lib/mock-data";
import { generateId } from "@/lib/utils";
import type { InviteMemberRequest } from "@/types";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ orgId: string }> }
) {
  try {
    const auth = authenticateRequest(request);
    const { orgId } = await params;
    if (auth.orgId !== orgId) return errorResponse("Forbidden", 403);
    return successResponse(MOCK_MEMBERS);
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
    const body: InviteMemberRequest = await request.json();
    const member = {
      id: generateId(),
      orgId,
      userId: generateId(),
      role: body.role,
      joinedAt: new Date(),
      user: { id: generateId(), email: body.email, name: body.email.split("@")[0], avatarUrl: null, createdAt: new Date() },
    };
    return successResponse(member, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
