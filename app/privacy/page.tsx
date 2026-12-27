export const metadata = { title: "Kebijakan Privasi · OyenLetter" };

export default function Privacy() {
  return (
    <main className="panel">
      <h1>Privasi</h1>
      <div className="box">
        <p><b>Data yang disimpan:</b> nama, email, dan foto profil akun Google; nickname dan gender yang kamu isi; data sesi login (termasuk alamat IP dan jenis browser); serta isi surat, nama penerima, dan waktu surat dibuka.</p>
        <p><b>Kegunaan:</b> menampilkan nama pengirim, mengantar surat, dan mencegah penyalahgunaan.</p>
        <p><b>Siapa yang melihat:</b> siapa pun yang memegang tautan (dan PIN, bila dipakai) dapat membaca surat. Admin melihat daftar pengirim dan penerima; isi surat ditampilkan di panel admin bila surat dilaporkan.</p>
        <p><b>Penyimpanan:</b> data disimpan di penyedia hosting dan database (Vercel dan Neon). Surat tidak bisa dibuka setelah 90 hari atau setelah dihapus, tetapi datanya masih tersimpan di database.</p>
        <p><b>Penghapusan data:</b> minta penghapusan permanen lewat email dukungan yang tampil di layar login Google.</p>
      </div>
      <p><a href="/">Kembali ke beranda</a></p>
    </main>
  );
}
