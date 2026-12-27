"use client";
import { useEffect, useState } from "react";

export default function Akun() {
  const [name, setName] = useState<string | null>();
  useEffect(() => {
    fetch("/api/me")
      .then((r) => r.json())
      .then((s) => {
        if (s.needsProfile) location.replace("/profil?next=/");
        else setName(s.name);
      })
      .catch(() => setName(null));
  }, []);
  if (name === undefined) return null;
  return name === null
    ? <a id="akun" className="btn" href="/login?next=/">Masuk</a>
    : <a id="akun" className="btn alt" href="/surat" title="Buka Surat Saya"><span>Hai, {name}</span></a>;
}
