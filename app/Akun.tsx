"use client";
import { useEffect, useState } from "react";

export default function Akun() {
  const [name, setName] = useState<string | null>();
  useEffect(() => {
    fetch("/api/auth/get-session")
      .then((r) => r.json())
      .then((s) => setName(s?.user?.name ?? null))
      .catch(() => setName(null));
  }, []);
  if (name === undefined) return null;
  return name === null
    ? <a id="akun" className="btn" href="/login?next=/">Masuk</a>
    : <a id="akun" className="btn alt" href="/surat" title="Buka Surat Saya"><span>Hai, {name}</span></a>;
}
