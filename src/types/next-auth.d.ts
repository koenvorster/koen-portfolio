import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      name?: string | null;
      email?: string | null;
      image?: string | null;
      /** Keycloak preferred_username */
      preferredUsername?: string;
      /** Keycloak realm roles */
      roles?: string[];
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    /** Keycloak preferred_username */
    preferredUsername?: string;
    /** Keycloak realm roles from realm_access.roles */
    roles?: string[];
    /** Keycloak id_token — used for SSO logout */
    idToken?: string;
    /** Keycloak access_token */
    accessToken?: string;
  }
}
