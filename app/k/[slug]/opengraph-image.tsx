import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { q } from "@/lib/db";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const uri = (svg: string | Buffer) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
const heart = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7 6" shape-rendering="crispEdges"><path fill="#E11D48" d="M1 0h2v1h1V0h2v1h1v2H6v1H5v1H4v1H3V5H2V4H1V3H0V1h1z"/><path fill="#fff" d="M1 1h1v1H1z"/></svg>`;
const envelope = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 11" shape-rendering="crispEdges"><path fill="#292524" d="M0 0h16v11H0z"/><path fill="#fff" d="M1 1h14v9H1z"/><path fill="#292524" d="M1 1h2v1h2v1h2v1h2V3h2V2h2V1h2v1h-2v1h-2v1H9v1H7V4H5V3H3V2H1z"/><path fill="#E11D48" d="M6 4h2v1h1V4h2v2h-1v1H9v1H8V7H7V6H6z"/></svg>`;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const [card] = await q<{ to: string }>(`SELECT recipient_name AS "to" FROM cards WHERE slug = $1 AND deleted_at IS NULL AND expires_at > now() AND NOT EXISTS (SELECT 1 FROM blocked b WHERE b.user_id = cards.sender_id)`, [(await params).slug]);
  const file = (p: string) => readFile(join(process.cwd(), "public", p));
  const [cat, bg, title, body] = await Promise.all([file("cat.svg"), file("og/bg.png"), file("og/title.woff"), file("og/body.woff")]);
  const to = card?.to ?? "kamu";
  const solid = "10px 10px 0 rgba(41,37,36,.35)";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", color: "#292524", fontFamily: "VT323" }}>
        <img src={`data:image/png;base64,${bg.toString("base64")}`} width={1200} height={630} style={{ position: "absolute", left: 0, top: 0 }} />
        <div style={{ display: "flex", position: "absolute", left: 0, top: 30, width: 1200, justifyContent: "center", fontFamily: "Silkscreen", fontSize: 84, color: "#FFF7C2", textShadow: "-5px 0 #292524, 5px 0 #292524, 0 -5px #292524, 0 5px #292524, 0 12px #F43F5E, 0 18px #292524" }}>OYENLETTER</div>
        <img src={uri(cat)} width={430} height={369} style={{ position: "absolute", left: 45, top: 205 }} />
        <img src={uri(envelope)} width={150} height={103} style={{ position: "absolute", left: 1030, top: 130, transform: "rotate(12deg)" }} />
        {[[470, 165, 48], [430, 250, 28], [1120, 290, 40], [40, 190, 36]].map(([left, top, w]) => (
          <img key={left} src={uri(heart)} width={w} height={Math.round((w * 6) / 7)} style={{ position: "absolute", left, top }} />
        ))}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", position: "absolute", left: 510, top: 215, width: 600, padding: "18px 24px 24px", background: "#FFF8E8", border: "10px solid #292524", boxShadow: "16px 16px 0 rgba(41,37,36,.35)" }}>
          <div style={{ display: "flex", fontFamily: "Silkscreen", fontSize: 46, color: "#E11D48", textShadow: "4px 4px 0 #FBBF24" }}>MEONG!</div>
          <div style={{ display: "flex", fontSize: 52 }}>Ada surat buat kamu,</div>
          <div style={{ display: "flex", justifyContent: "center", textAlign: "center", marginTop: 8, padding: "4px 24px", maxWidth: 540, background: "#FDE68A", border: "6px solid #292524", fontSize: to.length > 20 ? 40 : 64, wordBreak: "break-word" }}>{to}</div>
        </div>
        <div style={{ display: "flex", position: "absolute", left: 610, top: 505, width: 420, justifyContent: "center", padding: "14px 0", background: "#F97316", border: "8px solid #292524", boxShadow: solid, fontFamily: "Silkscreen", fontSize: 30, color: "#fff" }}><div style={{ display: "flex", textShadow: "3px 3px 0 #292524" }}>KETUK BUKA</div></div>
      </div>
    ),
    { ...size, fonts: [{ name: "Silkscreen", data: title, weight: 700 }, { name: "VT323", data: body, weight: 400 }] },
  );
}
