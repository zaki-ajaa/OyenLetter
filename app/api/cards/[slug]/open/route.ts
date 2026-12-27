import { q } from "@/lib/db";
import { ensureProfiles } from "@/lib/profile";
import { checkPin } from "@/lib/pin";

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { pin = "" } = await req.json().catch(() => ({}));
  await ensureProfiles();
  const [c] = await q<Record<string, string>>(`SELECT COALESCE(p.nickname, u.name) AS "from", c.recipient_name AS "to", c.message AS msg, c.arcade_mode AS game, c.closing,
    c.secret_message AS secret, c.pin_hash FROM cards c JOIN "user" u ON u.id = c.sender_id LEFT JOIN profiles p ON p.user_id = u.id
    WHERE c.slug = $1 AND c.deleted_at IS NULL AND c.expires_at > now()`, [slug]);
  if (!c) return fail("Surat tidak ditemukan.", 404);
  const { pin_hash, ...card } = c;
  if (pin_hash) {
    // Catat percobaan lebih dulu supaya tebakan paralel tetap terhitung
    const ok = await q(`UPDATE cards SET
        pin_fail = CASE WHEN pin_locked_until < now() THEN 1 ELSE pin_fail + 1 END,
        pin_locked_until = CASE WHEN pin_locked_until IS NULL OR pin_locked_until < now() THEN now() + interval '15 minutes' ELSE pin_locked_until END
      WHERE slug = $1 AND (pin_fail < 10 OR pin_locked_until < now()) RETURNING 1`, [slug]);
    if (!ok.length) return fail("Terlalu banyak percobaan. Tunggu 15 menit.", 429);
    if (!checkPin(String(pin), pin_hash)) return fail("PIN salah.", 403);
    await q("UPDATE cards SET pin_fail = 0, pin_locked_until = NULL WHERE slug = $1", [slug]);
  }
  await q("UPDATE cards SET opened_at = COALESCE(opened_at, now()) WHERE slug = $1", [slug]);
  return Response.json(card);
}
