import { z } from "zod";
import { q } from "./db";

export const GENDERS = { L: "Laki-laki", P: "Perempuan", X: "Tidak ingin menyebut" } as const;
export const profileSchema = z.object({ nickname: z.string().trim().min(1).max(30), gender: z.enum(["L", "P", "X"]) });
export const safeNext = (raw?: string) => (raw && /^\/(?![\/\\])/.test(raw) ? raw : "/");

// Tabel dibuat otomatis, jadi tidak perlu menjalankan SQL di Neon
let ready: Promise<unknown> | undefined;
export const ensureProfiles = () =>
  (ready ??= q(`CREATE TABLE IF NOT EXISTS profiles (
    user_id TEXT PRIMARY KEY REFERENCES "user"(id) ON DELETE CASCADE,
    nickname VARCHAR(30) NOT NULL,
    gender VARCHAR(1) NOT NULL CHECK (gender IN ('L','P','X'))
  )`)
    .then(() => q("ALTER TABLE cards ADD COLUMN IF NOT EXISTS closing VARCHAR(40) NOT NULL DEFAULT 'Dengan sayang'"))
    .catch((e) => { ready = undefined; throw e; }));

export async function getProfile(userId: string) {
  await ensureProfiles();
  return (await q<{ nickname: string; gender: string }>("SELECT nickname, gender FROM profiles WHERE user_id = $1", [userId]))[0];
}

export async function saveProfile(userId: string, form: FormData) {
  const p = profileSchema.safeParse(Object.fromEntries(form));
  if (!p.success) return false;
  await ensureProfiles();
  await q(`INSERT INTO profiles (user_id, nickname, gender) VALUES ($1,$2,$3)
    ON CONFLICT (user_id) DO UPDATE SET nickname = $2, gender = $3`, [userId, p.data.nickname, p.data.gender]);
  return true;
}
