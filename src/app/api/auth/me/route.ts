import { NextRequest } from "next/server";
import { authenticateRequest } from "@/lib/auth";
import { successResponse, handleApiError } from "@/lib/api-helpers";
import { MOCK_USER, MOCK_ORG, MOCK_MEMBERS } from "@/lib/mock-data";

export async function GET(request: NextRequest) {
  try {
    const auth = authenticateRequest(request);
    return successResponse({
      user: { ...MOCK_USER, id: auth.userId },
      org: MOCK_ORG,
      memberships: MOCK_MEMBERS,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
