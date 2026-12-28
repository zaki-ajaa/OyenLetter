import { q } from "./db";
import { checkPin } from "./pin";

const fail = (error: string, status: number) => Response.json({ error }, { status });

// Kunci 15 menit dimulai setelah 10 kali salah. Percobaan dicatat dulu supaya tebakan paralel tetap terhitung.
export async function guardPin(slug: string, hash: string, pin: string) {
  const ok = await q(`UPDATE cards SET
      pin_fail = CASE WHEN pin_locked_until < now() THEN 1 ELSE pin_fail + 1 END,
      pin_locked_until = CASE WHEN (CASE WHEN pin_locked_until < now() THEN 1 ELSE pin_fail + 1 END) >= 10
        THEN now() + interval '15 minutes' END
    WHERE slug = $1 AND (pin_locked_until IS NULL OR pin_locked_until < now()) RETURNING 1`, [slug]);
  if (!ok.length) return fail("Terlalu banyak percobaan. Tunggu 15 menit.", 429);
  if (!checkPin(pin, hash)) return fail("PIN salah.", 403);
  await q("UPDATE cards SET pin_fail = 0, pin_locked_until = NULL WHERE slug = $1", [slug]);
  return null;
}
