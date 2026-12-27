# OyenLetter v1.0

## Deploy ke Vercel
1. Unggah isi folder ini ke repositori GitHub, lalu di Vercel: Add New > Project.
2. Storage > Marketplace > Neon: buat database dan hubungkan (DATABASE_URL terisi).
3. Neon SQL Editor: jalankan seluruh isi db/schema.sql (sekali saja, pada database kosong).
4. Google Cloud Console > Google Auth Platform: isi data aplikasi, buat OAuth Client (Web application).
   Authorized redirect URI: https://DOMAIN-KAMU/api/auth/callback/google
   Publikasikan aplikasinya supaya bukan hanya akun uji yang bisa masuk.
5. Vercel > Settings > Environment Variables: isi semua yang ada di .env.example.
6. Redeploy.

## Lokal
Salin .env.example ke .env.local, isi, lalu npm install && npm run dev.
Redirect URI lokal: http://localhost:3000/api/auth/callback/google

## Aturan
- Surat berlaku 90 hari. Hapus = disembunyikan (data masih ada di database).
- Maksimal 20 surat per jam per akun. PIN salah 10 kali: terkunci 15 menit.
- Admin melihat isi surat hanya bila surat dilaporkan.
# OyenLetter
# OyenLetter
# OyenLetter
# OyenLetter
