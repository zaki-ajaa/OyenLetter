import { q } from "@/lib/db";

export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { reason } = await req.json().catch(() => ({}));
  if (typeof reason !== "string" || !reason.trim()) return new Response(null, { status: 400 });
  await q(`INSERT INTO reports (slug, reason) SELECT slug, $2 FROM cards WHERE slug = $1
    AND (SELECT count(*) FROM reports WHERE slug = $1) < 5`, [slug, reason.trim().slice(0, 200)]);
  return new Response(null, { status: 201 });
}
