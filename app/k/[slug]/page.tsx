import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Oren from "../../Oren";
import { q } from "@/lib/db";

type Props = { params: Promise<{ slug: string }> };
const find = async (slug: string) =>
  (await q<{ to: string; locked: boolean }>(`SELECT recipient_name AS "to", pin_hash IS NOT NULL AS locked FROM cards
    WHERE slug = $1 AND deleted_at IS NULL AND expires_at > now() AND NOT EXISTS (SELECT 1 FROM blocked b WHERE b.user_id = cards.sender_id)`, [slug]))[0];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await find((await params).slug);
  return { title: c ? `💌 Ada surat untuk ${c.to}!` : "OyenLetter", description: c ? "🐾 Oyen udah jauh-jauh nganterin, jangan dianggurin yaa. Ketuk buat buka 💌" : undefined, robots: { index: false } };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const c = await find(slug);
  if (!c) notFound();
  return <Oren SLUG={slug} LOCKED={c.locked} />;
}
