import { NextRequest } from "next/server";
import { authenticateRequest } from "@/lib/auth";
import { successResponse, errorResponse, handleApiError } from "@/lib/api-helpers";
import { MOCK_CALLS, MOCK_TRANSCRIPTS } from "@/lib/mock-data";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ orgId: string; callId: string }> }
) {
  try {
    const auth = authenticateRequest(request);
    const { orgId, callId } = await params;
    if (auth.orgId !== orgId) return errorResponse("Forbidden", 403);
    const call = MOCK_CALLS.find((c) => c.id === callId && c.orgId === orgId);
    if (!call) return errorResponse("Call not found", 404);
    const transcripts = MOCK_TRANSCRIPTS.filter((t) => t.callId === callId);
    return successResponse({ ...call, transcripts });
  } catch (error) {
    return handleApiError(error);
  }
}
