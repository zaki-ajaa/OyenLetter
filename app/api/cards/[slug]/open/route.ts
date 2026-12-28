import { q } from "@/lib/db";
import { ensureProfiles } from "@/lib/profile";
import { guardPin } from "@/lib/access";

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { pin = "" } = (await req.json().catch(() => null)) ?? {};
  await ensureProfiles();
  const [c] = await q<Record<string, string>>(`SELECT COALESCE(p.nickname, u.name) AS "from", c.recipient_name AS "to", c.message AS msg, c.arcade_mode AS game, c.closing,
    c.secret_message AS secret, c.pin_hash FROM cards c JOIN "user" u ON u.id = c.sender_id LEFT JOIN profiles p ON p.user_id = u.id
    WHERE c.slug = $1 AND c.deleted_at IS NULL AND c.expires_at > now()
    AND NOT EXISTS (SELECT 1 FROM blocked b WHERE b.user_id = c.sender_id)`, [slug]);
  if (!c) return fail("Surat tidak ditemukan.", 404);
  const { pin_hash, ...card } = c;
  if (pin_hash) {
    const denied = await guardPin(slug, pin_hash, String(pin));
    if (denied) return denied;
  }
  await q("UPDATE cards SET opened_at = COALESCE(opened_at, now()) WHERE slug = $1", [slug]);
  return Response.json(card);
}
