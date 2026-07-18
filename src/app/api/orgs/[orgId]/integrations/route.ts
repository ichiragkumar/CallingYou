import { NextRequest } from "next/server";
import { authenticateRequest } from "@/lib/auth";
import { successResponse, errorResponse, handleApiError } from "@/lib/api-helpers";
import { generateId } from "@/lib/utils";
import type { Integration } from "@/types";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ orgId: string }> }
) {
  try {
    const auth = authenticateRequest(request);
    const { orgId } = await params;
    if (auth.orgId !== orgId) return errorResponse("Forbidden", 403);
    return successResponse([]);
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
    const integration: Integration = {
      id: generateId(),
      orgId,
      type: body.type || "webhook",
      name: body.name || "New Integration",
      configEncrypted: null,
      isActive: false,
      lastTestedAt: null,
      createdAt: new Date(),
    };
    return successResponse(integration, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
