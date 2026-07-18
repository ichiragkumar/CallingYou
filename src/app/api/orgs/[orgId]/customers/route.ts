import { NextRequest } from "next/server";
import { authenticateRequest } from "@/lib/auth";
import { successResponse, errorResponse, handleApiError } from "@/lib/api-helpers";
import { MOCK_CUSTOMERS } from "@/lib/mock-data";
import { generateId } from "@/lib/utils";
import type { Customer, PaginatedResponse } from "@/types";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ orgId: string }> }
) {
  try {
    const auth = authenticateRequest(request);
    const { orgId } = await params;
    if (auth.orgId !== orgId) return errorResponse("Forbidden", 403);
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get("page") || "1");
    const pageSize = parseInt(url.searchParams.get("pageSize") || "20");
    const data = MOCK_CUSTOMERS.filter((c) => c.orgId === orgId);
    const response: PaginatedResponse<Customer> = {
      data: data.slice((page - 1) * pageSize, page * pageSize),
      total: data.length,
      page,
      pageSize,
      totalPages: Math.ceil(data.length / pageSize),
    };
    return successResponse(response);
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
    const body = await request.json();
    const customer: Customer = {
      id: generateId(),
      orgId,
      name: body.name,
      phone: body.phone,
      email: body.email || null,
      metadata: body.metadata || {},
      createdAt: new Date(),
    };
    return successResponse(customer, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
