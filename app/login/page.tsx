import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import GoogleLogo from "../GoogleLogo";
import Scene from "../Scene";

export default async function Login({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const raw = (await searchParams).next ?? "/";
  const next = /^\/(?![\/\\])/.test(raw) ? raw : "/";
  async function google() {
    "use server";
    const r = await auth.api.signInSocial({ body: { provider: "google", callbackURL: `/profil?next=${encodeURIComponent(next)}` }, headers: await headers() });
    if (r.url) redirect(r.url);
  }
  return (
    <main className="panel cute">
      <Scene />
      <img className="oyen" src="/cat.svg" alt="" width={190} height={163} />
      <h1>OyenLetter</h1>
      <div className="box">Masuk dulu supaya penerima tahu siapa pengirimnya.</div>
      <form action={google}><button className="google"><GoogleLogo />Masuk dengan Google</button></form>
      <p><a className="btn alt back-home" href="/">Beranda</a></p>
    </main>
  );
}
