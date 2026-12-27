import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { getProfile, safeNext, saveProfile } from "@/lib/profile";
import Fields from "../Fields";
import Scene from "../Scene";

export default async function Profil({ searchParams }: { searchParams: Promise<{ next?: string; edit?: string }> }) {
  const sp = await searchParams;
  const next = safeNext(sp.next);
  const u = await requireUser("/profil");
  const p = await getProfile(u.id);
  if (p && !sp.edit) redirect(next);

  async function save(form: FormData) {
    "use server";
    const user = await requireUser("/profil");
    if (await saveProfile(user.id, form)) redirect(next);
  }
  return (
    <main className="panel cute profil">
      <Scene />
      <img className="oyen" src="/cat.svg" alt="" width={150} height={129} />
      <h1>Kenalan dulu</h1>
      <div className="box">Nickname ini yang dilihat penerima suratmu.</div>
      <form action={save} className="box isian">
        <Fields nickname={p?.nickname ?? u.name.split(" ")[0].slice(0, 30)} gender={p?.gender} />
        <button>Simpan</button>
      </form>
    </main>
  );
}
