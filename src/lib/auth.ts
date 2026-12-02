import { betterAuth } from "better-auth";
import { createAuthMiddleware, APIError } from "better-auth/api";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";
import { attachDatabasePool } from "@vercel/functions";
import { getPasswordError } from "./password";

const client = new MongoClient(process.env.MONGODB_URI as string, {
  appName: "salonbook-client",
  maxIdleTimeMS: 5000,
});
attachDatabasePool(client);


// connect first so a Vercel function never freezes halfway through connecting
if (process.env.NEXT_PHASE !== "phase-production-build") {
  await client.connect();
}
const db = client.db(process.env.DB_NAME || "salonbook");

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },

  user: {
    modelName: "users",
    additionalFields: {
      // input: false — nobody can send a role or isBlocked value from the sign up form
      role: { type: "string", defaultValue: "customer", input: false },
      isBlocked: { type: "boolean", defaultValue: false, input: false },
    },
  },

  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;

      const passwordError = getPasswordError(ctx.body?.password || "");
      if (passwordError) {
        throw new APIError("BAD_REQUEST", { message: passwordError });
      }
    }),
  },
});
