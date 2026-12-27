import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export default async function Login({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const raw = (await searchParams).next ?? "/create";
  const next = /^\/(?![\/\\])/.test(raw) ? raw : "/create";
  async function google() {
    "use server";
    const r = await auth.api.signInSocial({ body: { provider: "google", callbackURL: next }, headers: await headers() });
    if (r.url) redirect(r.url);
  }
  return (
    <main className="panel">
      <h1>OyenLetter</h1>
      <div className="box">Masuk dulu supaya penerima tahu siapa pengirimnya.</div>
      <form action={google}><button>Masuk dengan Google</button></form>
    </main>
  );
}
