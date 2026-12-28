import { guardPin } from "@/lib/access";
import { q } from "@/lib/db";

export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { reason, pin = "" } = (await req.json().catch(() => null)) ?? {};
  if (typeof reason !== "string" || !reason.trim()) return new Response(null, { status: 400 });
  const [c] = await q<{ pin_hash: string | null }>(`SELECT pin_hash FROM cards WHERE slug = $1 AND deleted_at IS NULL
    AND expires_at > now() AND NOT EXISTS (SELECT 1 FROM blocked b WHERE b.user_id = cards.sender_id)`, [slug]);
  if (!c) return new Response(null, { status: 404 });
  // Surat ber-PIN hanya bisa dilaporkan oleh orang yang tahu PIN-nya
  if (c.pin_hash) {
    const denied = await guardPin(slug, c.pin_hash, String(pin));
    if (denied) return denied;
  }
  await q(`INSERT INTO reports (slug, reason) SELECT $1::varchar, $2::varchar
    WHERE (SELECT count(*) FROM reports WHERE slug = $1::varchar) < 5`, [slug, reason.trim().slice(0, 200)]);
  return new Response(null, { status: 201 });
}
