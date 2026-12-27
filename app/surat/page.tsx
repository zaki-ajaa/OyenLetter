import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth, requireUser } from "@/lib/auth";
import { q } from "@/lib/db";
import Scene from "../Scene";

type Row = { slug: string; to: string; date: string; opened: boolean; locked: boolean };

async function remove(form: FormData) {
  "use server";
  const u = await requireUser("/surat");
  await q("UPDATE cards SET deleted_at = now() WHERE slug = $1 AND sender_id = $2", [form.get("slug"), u.id]);
  revalidatePath("/surat");
}
async function logout() {
  "use server";
  await auth.api.signOut({ headers: await headers() });
  redirect("/");
}

export default async function Surat() {
  const u = await requireUser("/surat");
  const rows = await q<Row>(`SELECT slug, recipient_name AS "to", to_char(created_at, 'DD-MM-YYYY') AS date,
    opened_at IS NOT NULL AS opened, pin_hash IS NOT NULL AS locked FROM cards
    WHERE sender_id = $1 AND deleted_at IS NULL ORDER BY created_at DESC LIMIT 100`, [u.id]);
  return (
    <main className="panel cute">
      <Scene />
      <img className="oyen" src="/cat.svg" alt="" width={150} height={129} />
      <h1>Surat Saya</h1>
      <nav className="menu">
        <a className="btn" href="/create">Tulis surat</a>
        <a className="btn alt" href="/">Beranda</a>
        <a className="btn alt" href="/profil?edit=1&next=/surat">Ubah profil</a>
        {u.admin && <a className="btn alt" href="/admin">Admin</a>}
      </nav>
      {rows.length === 0 && <div className="box">Belum ada surat.</div>}
      {rows.map((r) => (
        <div className="box" key={r.slug}>
          <b>Untuk {r.to}</b> {r.locked && "🔒"}<br />
          {r.date} · {r.opened ? "sudah dibuka" : "belum dibuka"}<br />
          <a href={`/k/${r.slug}`}>/k/{r.slug}</a>
          <form action={remove}><input type="hidden" name="slug" value={r.slug} /><button className="alt">Hapus</button></form>
        </div>
      ))}
      <form action={logout}><button className="alt">Keluar ({u.email})</button></form>
    </main>
  );
}
