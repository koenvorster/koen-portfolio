import NextAuth from "next-auth";
import type { NextAuthOptions, Session } from "next-auth";
import KeycloakProvider from "next-auth/providers/keycloak";
import CredentialsProvider from "next-auth/providers/credentials";
import type { JWT } from "next-auth/jwt";

type KeycloakProfile = {
  realm_access?: { roles?: string[] };
  preferred_username?: string;
  email?: string;
  picture?: string;
  name?: string;
};

/** Decode a JWT payload without verifying the signature (safe — server-side only) */
function decodeJwtPayload(token: string): Record<string, unknown> {
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(Buffer.from(base64, "base64").toString("utf8"));
  } catch {
    return {};
  }
}

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    /**
     * Custom credentials provider — submits username/password directly to
     * Keycloak's token endpoint (ROPC flow). This allows a fully custom
     * login UI inside Next.js instead of the Keycloak-hosted login page.
     */
    CredentialsProvider({
      id: "keycloak-credentials",
      name: "Keycloak",
      credentials: {
        username: { label: "Gebruikersnaam", type: "text" },
        password: { label: "Wachtwoord", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) return null;

        const issuer = process.env.KEYCLOAK_ISSUER;
        const clientId = process.env.KEYCLOAK_CLIENT_ID;
        const clientSecret = process.env.KEYCLOAK_CLIENT_SECRET;
        if (!issuer || !clientId || !clientSecret) return null;

        try {
          const resp = await fetch(
            `${issuer}/protocol/openid-connect/token`,
            {
              method: "POST",
              headers: { "Content-Type": "application/x-www-form-urlencoded" },
              body: new URLSearchParams({
                client_id: clientId,
                client_secret: clientSecret,
                grant_type: "password",
                username: credentials.username,
                password: credentials.password,
                scope: "openid profile email",
              }),
            }
          );

          if (!resp.ok) return null;

          const tokens = await resp.json() as {
            access_token: string;
            id_token?: string;
            refresh_token?: string;
          };

          const payload = decodeJwtPayload(tokens.access_token);
          const roles = (payload.realm_access as { roles?: string[] })?.roles ?? [];

          // Only grant access if the user has the 'admin' role
          const allowedEmail = process.env.ADMIN_EMAIL;
          const hasAdminRole = roles.includes("admin");
          const hasAdminEmail = allowedEmail && payload.email === allowedEmail;

          if (!hasAdminRole && !hasAdminEmail) return null;

          return {
            id: payload.sub as string,
            name: (payload.name ?? payload.preferred_username) as string,
            email: payload.email as string,
            // Extra Keycloak fields stored on the user object for the JWT callback
            preferredUsername: payload.preferred_username as string,
            roles,
            idToken: tokens.id_token,
            accessToken: tokens.access_token,
          } as Record<string, unknown> & { id: string };
        } catch {
          return null;
        }
      },
    }),

    // Keep OIDC flow as fallback (used by /api/auth/signin/keycloak)
    KeycloakProvider({
      clientId: process.env.KEYCLOAK_CLIENT_ID ?? "",
      clientSecret: process.env.KEYCLOAK_CLIENT_SECRET ?? "",
      issuer: process.env.KEYCLOAK_ISSUER ?? "",
    }),
  ],
  callbacks: {
    async signIn({ account, profile, user }) {
      // CredentialsProvider: user object already validated in authorize()
      if (account?.provider === "keycloak-credentials") return true;

      // KeycloakProvider OIDC flow: check realm roles
      if (account?.provider === "keycloak") {
        const kc = profile as KeycloakProfile | undefined;
        const roles = kc?.realm_access?.roles ?? [];
        if (roles.includes("admin")) return true;
        const allowedEmail = process.env.ADMIN_EMAIL;
        if (allowedEmail && kc?.email === allowedEmail) return true;
        return "/auth/signin?error=AccessDenied";
      }

      return false;
    },

    async jwt({ token, account, profile, user }) {
      // CredentialsProvider — extra fields are on the user object
      if (account?.provider === "keycloak-credentials" && user) {
        const u = user as unknown as Record<string, unknown>;
        token.preferredUsername = u.preferredUsername as string;
        token.roles = u.roles as string[];
        token.idToken = u.idToken as string | undefined;
        token.accessToken = u.accessToken as string | undefined;
      }
      // KeycloakProvider OIDC flow
      if (account?.provider === "keycloak" && profile) {
        const kc = profile as KeycloakProfile;
        token.preferredUsername = kc.preferred_username;
        token.roles = kc.realm_access?.roles ?? [];
        if (account.id_token) token.idToken = account.id_token;
        if (account.access_token) token.accessToken = account.access_token;
      }
      return token;
    },

    async session({ session, token }: { session: Session; token: JWT }) {
      if (session.user) {
        session.user.preferredUsername = token.preferredUsername as string | undefined;
        session.user.roles = (token.roles as string[] | undefined) ?? [];
      }
      return session;
    },
  },

  events: {
    async signOut({ token }) {
      const issuer = process.env.KEYCLOAK_ISSUER;
      const idToken = (token as JWT).idToken as string | undefined;
      if (issuer && idToken) {
        try {
          await fetch(`${issuer}/protocol/openid-connect/logout?id_token_hint=${idToken}`);
        } catch { /* best-effort */ }
      }
    },
  },

  pages: {
    signIn: "/auth/signin",
    error: "/auth/signin",
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };

