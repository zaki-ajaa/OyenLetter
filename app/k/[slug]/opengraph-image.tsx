import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { q } from "@/lib/db";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const uri = (svg: string | Buffer) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
const envelope = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 11" shape-rendering="crispEdges"><path fill="#292524" d="M0 0h16v11H0z"/><path fill="#fff" d="M1 1h14v9H1z"/><path fill="#292524" d="M1 1h2v1h2v1h2v1h2V3h2V2h2V1h2v1h-2v1h-2v1H9v1H7V4H5V3H3V2H1z"/><path fill="#E11D48" d="M6 4h2v1h1V4h2v2h-1v1H9v1H8V7H7V6H6z"/></svg>`;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const [card] = await q<{ to: string }>(`SELECT recipient_name AS "to" FROM cards WHERE slug = $1 AND deleted_at IS NULL AND expires_at > now()`, [(await params).slug]);
  const cat = await readFile(join(process.cwd(), "public/cat.svg"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#9DD3F2", color: "#292524" }}>
        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center" }}>
          <img src={uri(cat)} width={420} height={360} />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginLeft: 40, width: 640 }}>
            <img src={uri(envelope)} width={256} height={176} />
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 28, padding: "22px 32px", width: 640, background: "#FFF8E8", border: "10px solid #292524", boxShadow: "14px 14px 0 rgba(0,0,0,.2)" }}>
              <div style={{ display: "flex", fontSize: 64, color: "#C2410C" }}>Meong! Ada surat</div>
              <div style={{ display: "flex", fontSize: 44, textAlign: "center", wordBreak: "break-word" }}>{`untuk ${card?.to ?? "kamu"}`}</div>
            </div>
            <div style={{ display: "flex", marginTop: 34, padding: "14px 30px", background: "#F97316", border: "8px solid #292524", fontSize: 32 }}>Ketuk untuk membuka</div>
          </div>
        </div>
        <div style={{ display: "flex", height: 34, background: "#5DAE4B" }} />
        <div style={{ display: "flex", height: 44, background: "#A06A45" }} />
      </div>
    ),
    size,
  );
}
