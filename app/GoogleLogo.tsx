const ART = ["..RRRR..", ".RRRRRR.", "YY......", "YY..BBBB", "YY..BBBB", "YY....BB", ".GGGGGB.", "..GGGG.."];
const C: Record<string, string> = { R: "#EA4335", Y: "#FBBC05", G: "#34A853", B: "#4285F4" };

export default function GoogleLogo() {
  return (
    <svg viewBox="0 0 8 8" width="24" height="24" shapeRendering="crispEdges" aria-hidden="true">
      {ART.flatMap((r, y) => [...r].map((c, x) => C[c] && <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={C[c]} />))}
    </svg>
  );
}
