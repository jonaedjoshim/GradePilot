import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { getDatabase } from "../db/mongodb.js";

let authInstance = null;
let authPromise = null;

export async function getAuth() {
  if (authInstance) {
    return authInstance;
  }

  if (!authPromise) {
    authPromise = createAuth().catch((error) => {
      authPromise = null;
      throw error;
    });
  }

  return authPromise;
}

async function createAuth() {
  const database = await getDatabase();

  const {
    GOOGLE_CLIENT_ID: googleClientId,
    GOOGLE_CLIENT_SECRET: googleClientSecret,
    BETTER_AUTH_URL: baseURL,
    BETTER_AUTH_SECRET: authSecret,
    BETTER_AUTH_TRUSTED_ORIGINS: trustedOriginsInput,
  } = process.env;

  if (!baseURL) {
    throw new Error("BETTER_AUTH_URL is not configured");
  }

  if (!authSecret) {
    throw new Error("BETTER_AUTH_SECRET is not configured");
  }

  const extraTrustedOrigins = (trustedOriginsInput ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  const auth = betterAuth({
    appName: "GradePilot",

    baseURL,

    secret: authSecret,

    database: mongodbAdapter(database),

    // Base URL is trusted by default; localhost entries cover `vercel dev`
    // and Vite-only previews during development.
    trustedOrigins: [
      baseURL,
      "http://localhost:3000",
      "http://localhost:5173",
      ...extraTrustedOrigins,
    ],

    account: {
      accountLinking: {
        enabled: true,
        trustedProviders: ["google"],
        // No email-verification sending is configured, so password
        // registrations stay locally unverified; Google's verified email
        // claim is used as the ownership proof for implicit linking.
        requireLocalEmailVerified: false,
      },
    },

    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
    },

    socialProviders: {
      ...(googleClientId && googleClientSecret
        ? {
            google: {
              clientId: googleClientId,
              clientSecret: googleClientSecret,
            },
          }
        : {}),
    },

    session: {
      expiresIn: 60 * 60 * 24 * 7,
      updateAge: 60 * 60 * 24,
    },

    advanced: {
      cookiePrefix: "gradepilot",
    },
  });

  authInstance = auth;

  return auth;
}
