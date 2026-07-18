import { NextRequest } from "next/server";
import { authenticateRequest } from "@/lib/auth";
import { successResponse, errorResponse, handleApiError } from "@/lib/api-helpers";
import { MOCK_CAMPAIGNS } from "@/lib/mock-data";
import { generateId } from "@/lib/utils";
import type { Campaign, CreateCampaignRequest } from "@/types";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ orgId: string }> }
) {
  try {
    const auth = authenticateRequest(request);
    const { orgId } = await params;
    if (auth.orgId !== orgId) return errorResponse("Forbidden", 403);
    return successResponse(MOCK_CAMPAIGNS.filter((c) => c.orgId === orgId));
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
    const body: CreateCampaignRequest = await request.json();
    const campaign: Campaign = {
      id: generateId(),
      orgId,
      name: body.name,
      channel: body.channel,
      agentId: body.agentId || null,
      status: body.scheduledAt ? "scheduled" : "draft",
      customerCount: body.customerIds.length,
      scheduledAt: body.scheduledAt ? new Date(body.scheduledAt) : null,
      completedAt: null,
      createdAt: new Date(),
    };
    return successResponse(campaign, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
