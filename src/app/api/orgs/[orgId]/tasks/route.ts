import { NextRequest } from "next/server";
import { authenticateRequest } from "@/lib/auth";
import { successResponse, errorResponse, handleApiError } from "@/lib/api-helpers";
import { MOCK_TASKS } from "@/lib/mock-data";
import { generateId } from "@/lib/utils";
import type { CreateTaskRequest, Task } from "@/types";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ orgId: string }> }
) {
  try {
    const auth = authenticateRequest(request);
    const { orgId } = await params;
    if (auth.orgId !== orgId) return errorResponse("Forbidden", 403);
    const url = new URL(request.url);
    const status = url.searchParams.get("status");
    let tasks = MOCK_TASKS.filter((t) => t.orgId === orgId);
    if (status) tasks = tasks.filter((t) => t.status === status);
    return successResponse(tasks);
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
    const body: CreateTaskRequest = await request.json();
    const task: Task = {
      id: generateId(),
      orgId,
      agentId: body.agentId,
      customerId: body.customerId,
      taskType: body.taskType,
      contextData: body.contextData,
      status: "queued",
      priority: body.priority || 0,
      campaignId: null,
      scheduledAt: body.scheduledAt ? new Date(body.scheduledAt) : null,
      completedAt: null,
      createdAt: new Date(),
    };
    return successResponse(task, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
