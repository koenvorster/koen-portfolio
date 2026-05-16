import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * GET /api/auth/keycloak-reset-password
 *
 * Redirects the user to Keycloak's built-in password reset / forgot-password flow.
 * Keycloak handles the full reset email flow out of the box.
 *
 * Query params:
 *   - redirect_after (optional): where to send the user after reset (default: /auth/signin)
 */
export async function GET(request: NextRequest) {
  const issuer = process.env.KEYCLOAK_ISSUER;
  const clientId = process.env.KEYCLOAK_CLIENT_ID;
  const baseUrl = process.env.NEXTAUTH_URL ?? "http://localhost:3000";

  const { searchParams } = new URL(request.url);
  const redirectAfter = searchParams.get("redirect_after") ?? "/auth/signin";
  const redirectUri = new URL(redirectAfter, baseUrl).toString();

  if (!issuer || !clientId) {
    return NextResponse.redirect(new URL("/auth/signin", request.url));
  }

  // Keycloak's built-in forgot-password action URL
  // ?kc_action=UPDATE_PASSWORD triggers the reset flow directly
  const resetUrl = new URL(
    `${issuer}/protocol/openid-connect/auth`
  );
  resetUrl.searchParams.set("client_id", clientId);
  resetUrl.searchParams.set("redirect_uri", redirectUri);
  resetUrl.searchParams.set("response_type", "code");
  resetUrl.searchParams.set("scope", "openid");
  resetUrl.searchParams.set("kc_action", "UPDATE_PASSWORD");

  return NextResponse.redirect(resetUrl.toString());
}
