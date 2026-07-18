import { NextRequest } from "next/server";
import { authenticateRequest } from "@/lib/auth";
import { successResponse, errorResponse, handleApiError } from "@/lib/api-helpers";
import type { ImportCustomersRequest } from "@/types";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ orgId: string }> }
) {
  try {
    const auth = authenticateRequest(request);
    const { orgId } = await params;
    if (auth.orgId !== orgId) return errorResponse("Forbidden", 403);
    const body: ImportCustomersRequest = await request.json();
    return successResponse({
      imported: body.customers.length,
      failed: 0,
      total: body.customers.length,
    }, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
