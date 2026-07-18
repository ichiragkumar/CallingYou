import { NextRequest } from "next/server";
import { authenticateRequest } from "@/lib/auth";
import { successResponse, errorResponse, handleApiError } from "@/lib/api-helpers";
import { MOCK_AGENTS } from "@/lib/mock-data";
import { generateId } from "@/lib/utils";
import type { CreateAgentRequest, Agent } from "@/types";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ orgId: string }> }
) {
  try {
    const auth = authenticateRequest(request);
    const { orgId } = await params;
    if (auth.orgId !== orgId) return errorResponse("Forbidden", 403);
    return successResponse(MOCK_AGENTS.filter((a) => a.orgId === orgId));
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
    const body: CreateAgentRequest = await request.json();
    const now = new Date();
    const agent: Agent = {
      id: generateId(),
      orgId,
      name: body.name,
      description: body.description,
      vertical: body.vertical,
      taskType: body.taskType,
      voice: body.voice,
      personality: body.personality,
      scriptTemplate: body.scriptTemplate,
      systemPrompt: body.systemPrompt,
      variables: body.variables,
      isActive: true,
      maxRetries: body.maxRetries,
      retryIntervalMinutes: body.retryIntervalMinutes,
      createdAt: now,
      updatedAt: now,
    };
    return successResponse(agent, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
