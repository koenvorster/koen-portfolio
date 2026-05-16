import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * GET /api/auth/keycloak-logout
 *
 * Performs a full logout:
 * 1. Reads the idToken from the encrypted NextAuth JWT cookie
 * 2. Redirects to Keycloak's end_session_endpoint (ends SSO session)
 * 3. Keycloak redirects back to the post_logout_redirect_uri (homepage)
 *
 * NextAuth session cookies are cleared automatically when the Keycloak
 * session ends and the user is redirected back without a valid session.
 * We also explicitly clear the session cookie here for speed.
 */
export async function GET(request: NextRequest) {
  const token = await getToken({ req: request });
  const issuer = process.env.KEYCLOAK_ISSUER;
  const baseUrl = process.env.NEXTAUTH_URL ?? "http://localhost:3000";

  if (issuer && token?.idToken) {
    const logoutUrl = new URL(
      `${issuer}/protocol/openid-connect/logout`
    );
    logoutUrl.searchParams.set("id_token_hint", token.idToken);
    logoutUrl.searchParams.set("post_logout_redirect_uri", baseUrl);

    const response = NextResponse.redirect(logoutUrl.toString());

    // Clear NextAuth session cookies proactively
    response.cookies.delete("next-auth.session-token");
    response.cookies.delete("__Secure-next-auth.session-token");
    response.cookies.delete("next-auth.callback-url");

    return response;
  }

  // Fallback if no Keycloak session — just go home
  return NextResponse.redirect(new URL("/", request.url));
}
