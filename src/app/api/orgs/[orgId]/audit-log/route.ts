import { NextRequest } from "next/server";
import { authenticateRequest } from "@/lib/auth";
import { successResponse, errorResponse, handleApiError } from "@/lib/api-helpers";
import { MOCK_AUDIT_LOG } from "@/lib/mock-data";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ orgId: string }> }
) {
  try {
    const auth = authenticateRequest(request);
    const { orgId } = await params;
    if (auth.orgId !== orgId) return errorResponse("Forbidden", 403);
    const logs = MOCK_AUDIT_LOG.filter((l) => l.orgId === orgId);
    return successResponse({ data: logs, total: logs.length, page: 1, pageSize: 50, totalPages: 1 });
  } catch (error) {
    return handleApiError(error);
  }
}
