import { NextRequest } from "next/server";
import { authenticateRequest } from "@/lib/auth";
import { successResponse, errorResponse, handleApiError } from "@/lib/api-helpers";
import { MOCK_CALLS } from "@/lib/mock-data";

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
    const outcome = url.searchParams.get("outcome");
    let calls = MOCK_CALLS.filter((c) => c.orgId === orgId);
    if (status) calls = calls.filter((c) => c.status === status);
    if (outcome) calls = calls.filter((c) => c.outcome === outcome);
    return successResponse(calls);
  } catch (error) {
    return handleApiError(error);
  }
}
