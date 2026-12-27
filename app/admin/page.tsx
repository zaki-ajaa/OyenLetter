import { revalidatePath } from "next/cache";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { q } from "@/lib/db";

async function act(form: FormData) {
  "use server";
  if (!(await requireUser("/admin")).admin) notFound();
  const id = String(form.get("id"));
  const sql = {
    delete: "UPDATE cards SET deleted_at = now() WHERE slug = $1",
    block: "INSERT INTO blocked (user_id) VALUES ($1) ON CONFLICT DO NOTHING",
    unblock: "DELETE FROM blocked WHERE user_id = $1",
    dismiss: "DELETE FROM reports WHERE slug = $1",
  }[String(form.get("do"))];
  if (sql) await q(sql, [id]);
  revalidatePath("/admin");
}

const Do = ({ name, id, label }: { name: string; id: string; label: string }) => (
  <form action={act} style={{ display: "inline" }}>
    <input type="hidden" name="do" value={name} /><input type="hidden" name="id" value={id} />
    <button className="alt">{label}</button>
  </form>
);

export default async function Admin() {
  if (!(await requireUser("/admin")).admin) notFound();
  const users = await q<{ id: string; name: string; email: string; blocked: boolean; n: number }>(
    `SELECT u.id, u.name, u.email, b.user_id IS NOT NULL AS blocked, (SELECT count(*)::int FROM cards WHERE sender_id = u.id) AS n
     FROM "user" u LEFT JOIN blocked b ON b.user_id = u.id ORDER BY u."createdAt" DESC LIMIT 200`);
  // Isi surat hanya ikut diambil bila ada laporan
  const cards = await q<{ slug: string; from: string; to: string; opened: boolean; reasons: string | null; msg: string | null }>(
    `SELECT c.slug, u.email AS "from", c.recipient_name AS "to", c.opened_at IS NOT NULL AS opened, r.reasons,
       CASE WHEN r.reasons IS NOT NULL THEN concat_ws(' | ', c.message, NULLIF(c.secret_message, '')) END AS msg
     FROM cards c JOIN "user" u ON u.id = c.sender_id
     LEFT JOIN (SELECT slug, string_agg(reason, '; ') AS reasons FROM reports GROUP BY slug) r ON r.slug = c.slug
     WHERE c.deleted_at IS NULL ORDER BY (r.reasons IS NULL), c.created_at DESC LIMIT 200`);
  return (
    <main className="panel">
      <h1>Admin</h1>
      <p><a href="/surat">Surat Saya</a> · {users.length} pengguna · {cards.length} surat</p>
      <h2>Surat</h2>
      {cards.map((c) => (
        <div className="box" key={c.slug}>
          {c.from} → <b>{c.to}</b> · {c.opened ? "dibuka" : "belum dibuka"}
          {c.reasons && <p>⚠️ Laporan: {c.reasons}<br />Isi: {c.msg}</p>}
          <div><Do name="delete" id={c.slug} label="Hapus" />{c.reasons && <Do name="dismiss" id={c.slug} label="Abaikan laporan" />}</div>
        </div>
      ))}
      <h2>Pengguna</h2>
      {users.map((u) => (
        <div className="box" key={u.id}>
          <b>{u.name}</b> · {u.email} · {u.n} surat<br />
          <Do name={u.blocked ? "unblock" : "block"} id={u.id} label={u.blocked ? "Buka blokir" : "Blokir"} />
        </div>
      ))}
    </main>
  );
}
