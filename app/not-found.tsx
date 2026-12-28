import Scene from "./Scene";

export default function NotFound() {
  return (
    <>
      <Scene />
      <main className="panel">
        <h1>Meong?</h1>
        <div className="box">Surat ini tidak ditemukan. Mungkin sudah dihapus, kedaluwarsa, atau tautannya salah.</div>
        <p><a href="/">Kembali ke beranda</a></p>
      </main>
    </>
  );
}
