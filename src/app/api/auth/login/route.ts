import { NextRequest } from "next/server";
import { signToken, verifyPassword, hashPassword } from "@/lib/auth";
import { successResponse, errorResponse } from "@/lib/api-helpers";
import { MOCK_USER, MOCK_ORG, MOCK_MEMBERS } from "@/lib/mock-data";
import type { LoginRequest, LoginResponse } from "@/types";

const DEMO_PASSWORD_HASH = "$2a$12$placeholder";
let cachedHash: string | null = null;

async function getDemoHash(): Promise<string> {
  if (!cachedHash) {
    cachedHash = await hashPassword("password123");
  }
  return cachedHash;
}

export async function POST(request: NextRequest) {
  try {
    const body: LoginRequest = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return errorResponse("Email and password are required", 400);
    }

    if (email !== MOCK_USER.email) {
      return errorResponse("Invalid email or password", 401);
    }

    const hash = await getDemoHash();
    const valid = await verifyPassword(password, hash);
    if (!valid) {
      return errorResponse("Invalid email or password", 401);
    }

    const token = signToken({
      userId: MOCK_USER.id,
      email: MOCK_USER.email,
      orgId: MOCK_ORG.id,
      role: "owner",
    });

    const response: LoginResponse = {
      token,
      user: MOCK_USER,
      org: MOCK_ORG,
      memberships: MOCK_MEMBERS,
    };

    return successResponse(response);
  } catch {
    return errorResponse("Internal server error", 500);
  }
}
