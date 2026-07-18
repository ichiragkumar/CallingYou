import { NextRequest } from "next/server";
import { authenticateRequest } from "@/lib/auth";
import { successResponse, errorResponse, handleApiError } from "@/lib/api-helpers";
import { MOCK_AGENTS } from "@/lib/mock-data";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ orgId: string; agentId: string }> }
) {
  try {
    const auth = authenticateRequest(request);
    const { orgId, agentId } = await params;
    if (auth.orgId !== orgId) return errorResponse("Forbidden", 403);
    const agent = MOCK_AGENTS.find((a) => a.id === agentId && a.orgId === orgId);
    if (!agent) return errorResponse("Agent not found", 404);
    return successResponse(agent);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ orgId: string; agentId: string }> }
) {
  try {
    const auth = authenticateRequest(request);
    const { orgId, agentId } = await params;
    if (auth.orgId !== orgId) return errorResponse("Forbidden", 403);
    const agent = MOCK_AGENTS.find((a) => a.id === agentId);
    if (!agent) return errorResponse("Agent not found", 404);
    const body = await request.json();
    return successResponse({ ...agent, ...body, updatedAt: new Date() });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ orgId: string; agentId: string }> }
) {
  try {
    const auth = authenticateRequest(request);
    const { orgId, agentId } = await params;
    if (auth.orgId !== orgId) return errorResponse("Forbidden", 403);
    const agent = MOCK_AGENTS.find((a) => a.id === agentId);
    if (!agent) return errorResponse("Agent not found", 404);
    return new Response(null, { status: 204 });
  } catch (error) {
    return handleApiError(error);
  }
}
