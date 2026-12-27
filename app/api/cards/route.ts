import { randomBytes } from "crypto";
import { currentUser } from "@/lib/auth";
import { cardSchema } from "@/lib/card";
import { q } from "@/lib/db";
import { ensureProfiles } from "@/lib/profile";
import { hashPin } from "@/lib/pin";

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return fail("Login dulu ya.", 401);
  if (user.blocked) return fail("Akunmu diblokir admin.", 403);
  const p = cardSchema.safeParse(await req.json().catch(() => null));
  if (!p.success) return fail("Isi penerima dan pesan. PIN harus 4-8 angka.", 400);
  const [{ n }] = await q<{ n: number }>("SELECT count(*)::int AS n FROM cards WHERE sender_id = $1 AND created_at > now() - interval '1 hour'", [user.id]);
  if (n >= 20) return fail("Terlalu banyak surat. Coba lagi sejam lagi.", 429);
  const slug = randomBytes(8).toString("base64url");
  const c = p.data;
  await ensureProfiles();
  await q("INSERT INTO cards (slug, sender_id, recipient_name, message, arcade_mode, secret_message, pin_hash, closing) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)",
    [slug, user.id, c.to, c.msg, c.game, c.secret, c.pin ? hashPin(c.pin) : null, c.closing || "Dengan sayang"]);
  return Response.json({ slug }, { status: 201 });
}
