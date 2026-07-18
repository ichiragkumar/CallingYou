import { NextResponse } from "next/server";
import { AuthError } from "./auth";
import type { ApiError } from "@/types";

export function successResponse<T>(data: T, status: number = 200): NextResponse {
  return NextResponse.json(data, { status });
}

export function errorResponse(message: string, status: number = 400, code?: string): NextResponse {
  const body: ApiError = {
    message,
    code: code || `ERR_${status}`,
    status,
  };
  return NextResponse.json(body, { status });
}

export function handleApiError(error: unknown): NextResponse {
  if (error instanceof AuthError) {
    return errorResponse(error.message, error.status, "AUTH_ERROR");
  }
  if (error instanceof Error) {
    console.error("API Error:", error);
    return errorResponse(error.message, 500, "INTERNAL_ERROR");
  }
  return errorResponse("An unexpected error occurred", 500, "UNKNOWN_ERROR");
}
