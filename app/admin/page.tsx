import { revalidatePath } from "next/cache";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { q } from "@/lib/db";
import { ensureProfiles, saveProfile } from "@/lib/profile";
import Fields from "../Fields";
import Scene from "../Scene";

async function act(form: FormData) {
  "use server";
  const me = await requireUser("/admin");
  if (!me.admin) notFound();
  const id = String(form.get("id"));
  if (form.get("do") === "profile") await saveProfile(id, form);
  // Admin tidak bisa menghapus akunnya sendiri
  if (form.get("do") === "remove" && id !== me.id) await q('DELETE FROM "user" WHERE id = $1', [id]);
  const sql = {
    delete: "UPDATE cards SET deleted_at = now() WHERE slug = $1",
    block: "INSERT INTO blocked (user_id) VALUES ($1) ON CONFLICT DO NOTHING",
    unblock: "DELETE FROM blocked WHERE user_id = $1",
    logout: 'DELETE FROM session WHERE "userId" = $1',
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
  await ensureProfiles();
  const users = await q<{ id: string; name: string; email: string; blocked: boolean; n: number; nickname: string | null; gender: string | null }>(
    `SELECT u.id, u.name, u.email, p.nickname, p.gender, b.user_id IS NOT NULL AS blocked, (SELECT count(*)::int FROM cards WHERE sender_id = u.id) AS n
     FROM "user" u LEFT JOIN blocked b ON b.user_id = u.id LEFT JOIN profiles p ON p.user_id = u.id ORDER BY u."createdAt" DESC LIMIT 200`);
  // Isi surat hanya ikut diambil bila ada laporan
  const cards = await q<{ slug: string; from: string; to: string; opened: boolean; reasons: string | null; msg: string | null }>(
    `SELECT c.slug, u.email AS "from", c.recipient_name AS "to", c.opened_at IS NOT NULL AS opened, r.reasons,
       CASE WHEN r.reasons IS NOT NULL THEN concat_ws(' | ', c.message, NULLIF(c.secret_message, '')) END AS msg
     FROM cards c JOIN "user" u ON u.id = c.sender_id
     LEFT JOIN (SELECT slug, string_agg(reason, '; ') AS reasons FROM reports GROUP BY slug) r ON r.slug = c.slug
     WHERE c.deleted_at IS NULL ORDER BY (r.reasons IS NULL), c.created_at DESC LIMIT 200`);
  return (
    <main className="panel cute">
      <Scene />
      <img className="oyen" src="/cat.svg" alt="" width={150} height={129} />
      <h1>Admin</h1>
      <nav className="menu">
        <a className="btn" href="/surat">Surat Saya</a>
        <a className="btn alt" href="/">Beranda</a>
      </nav>
      <div className="stats">
        <div className="box"><b>{users.length}</b>pengguna</div>
        <div className="box"><b>{cards.length}</b>surat</div>
      </div>
      <h2>💌 Surat</h2>
      {cards.length === 0 && <div className="box">Belum ada surat. Oyen masih santai.</div>}
      {cards.map((c) => (
        <div className="box" key={c.slug}>
          <b>Untuk {c.to}</b><br />
          dari {c.from}<br />
          <span className="tag">{c.opened ? "sudah dibuka" : "belum dibuka"}</span>
          {c.reasons && <p className="warn">⚠️ Laporan: {c.reasons}<br />Isi: {c.msg}</p>}
          <div className="act"><Do name="delete" id={c.slug} label="Hapus" />{c.reasons && <Do name="dismiss" id={c.slug} label="Abaikan laporan" />}</div>
        </div>
      ))}
      <h2>🐾 Pengguna</h2>
      {users.map((u) => (
        <div className="box" key={u.id}>
          <b>{u.nickname ?? u.name}</b> {u.nickname && `(${u.name})`}<br />
          {u.email}<br />
          <span className="tag">{u.n} surat</span>{u.blocked && <span className="tag">diblokir</span>}
          <div className="act"><Do name={u.blocked ? "unblock" : "block"} id={u.id} label={u.blocked ? "Buka blokir" : "Blokir"} /><Do name="logout" id={u.id} label="Paksa keluar" /></div>
          <details>
            <summary>Ubah profil</summary>
            <form action={act} className="isian">
              <input type="hidden" name="do" value="profile" /><input type="hidden" name="id" value={u.id} />
              <Fields nickname={u.nickname ?? ""} gender={u.gender ?? undefined} />
              <button className="alt">Simpan</button>
            </form>
          </details>
          <details>
            <summary>Hapus akun</summary>
            <p className="warn">Akun dan semua suratnya terhapus permanen.</p>
            <Do name="remove" id={u.id} label="Ya, hapus" />
          </details>
        </div>
      ))}
    </main>
  );
}
