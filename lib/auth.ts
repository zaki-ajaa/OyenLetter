import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { pool, q } from "./db";

export const auth = betterAuth({
  database: pool,
  socialProviders: {
    google: { clientId: process.env.GOOGLE_CLIENT_ID ?? "", clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "" },
  },
  plugins: [nextCookies()],
});

export async function currentUser() {
  const s = await auth.api.getSession({ headers: await headers() });
  if (!s) return null;
  const admins = (process.env.ADMIN_EMAILS ?? "").toLowerCase().split(",").map((x) => x.trim());
  const blocked = (await q("SELECT 1 FROM blocked WHERE user_id = $1", [s.user.id])).length > 0;
  return { ...s.user, blocked, admin: s.user.emailVerified && admins.includes(s.user.email.toLowerCase()) };
}

export async function requireUser(back: string) {
  const u = await currentUser();
  if (!u) redirect(`/login?next=${encodeURIComponent(back)}`);
  return u;
}
