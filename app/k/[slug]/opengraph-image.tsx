import { ImageResponse } from "next/og";
import { q } from "@/lib/db";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CAT = ["K........K", "KOK....KOK", "KOOKKKKOOK", "KOOOOOOOOK", "KOKOOOOKOK", "KPOOCCOOPK", "KOOCKKCOOK", ".KKKKKKKK."];
const COLOR: Record<string, string> = { K: "#292524", O: "#F97316", C: "#FFF1DC", P: "#FDA4AF" };
const cat = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 8" shape-rendering="crispEdges">${CAT.flatMap((r, y) =>
  [...r].map((c, x) => (COLOR[c] ? `<rect x="${x}" y="${y}" width="1" height="1" fill="${COLOR[c]}"/>` : ""))).join("")}</svg>`;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const [card] = await q<{ to: string }>(`SELECT recipient_name AS "to" FROM cards WHERE slug = $1 AND deleted_at IS NULL`, [(await params).slug]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#9DD3F2", color: "#292524" }}>
        <img src={`data:image/svg+xml,${encodeURIComponent(cat)}`} width={300} height={240} />
        <div style={{ display: "flex", marginTop: 30, padding: "24px 48px", background: "#FFF8E8", border: "10px solid #292524", fontSize: 54 }}>
          {`Meong! Ada surat untuk ${card?.to ?? "kamu"}`}
        </div>
        <div style={{ display: "flex", marginTop: 26, fontSize: 32 }}>Ketuk untuk membuka kiriman OyenLetter</div>
      </div>
    ),
    size,
  );
}
