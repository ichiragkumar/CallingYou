import { NextRequest } from "next/server";
import { authenticateRequest } from "@/lib/auth";
import { successResponse, errorResponse, handleApiError } from "@/lib/api-helpers";
import { MOCK_TASKS, MOCK_CUSTOMERS, MOCK_AGENTS } from "@/lib/mock-data";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ orgId: string; taskId: string }> }
) {
  try {
    const auth = authenticateRequest(request);
    const { orgId, taskId } = await params;
    if (auth.orgId !== orgId) return errorResponse("Forbidden", 403);
    const task = MOCK_TASKS.find((t) => t.id === taskId && t.orgId === orgId);
    if (!task) return errorResponse("Task not found", 404);
    const customer = MOCK_CUSTOMERS.find((c) => c.id === task.customerId);
    const agent = MOCK_AGENTS.find((a) => a.id === task.agentId);
    return successResponse({ ...task, customer, agent });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ orgId: string; taskId: string }> }
) {
  try {
    const auth = authenticateRequest(request);
    const { orgId, taskId } = await params;
    if (auth.orgId !== orgId) return errorResponse("Forbidden", 403);
    const task = MOCK_TASKS.find((t) => t.id === taskId);
    if (!task) return errorResponse("Task not found", 404);
    const body = await request.json();
    return successResponse({ ...task, ...body });
  } catch (error) {
    return handleApiError(error);
  }
}
