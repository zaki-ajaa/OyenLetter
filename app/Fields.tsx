import { GENDERS } from "@/lib/profile";

// Ikon pixel 8x8: laki-laki, perempuan, anonim
const ICONS: Record<string, [string, string[]]> = {
  L: ["#2563EB", ["....####", "......##", ".....#.#", ".###.#..", "#...#...", "#...#...", "#...#...", ".###...."]],
  P: ["#EC4899", ["..###...", ".#...#..", ".#...#..", ".#...#..", "..###...", "...#....", ".#####..", "...#...."]],
  X: ["#8A8A8A", ["..####..", ".##..##.", ".....##.", "....##..", "...##...", "...##...", "........", "...##..."]],
};

export default function Fields({ nickname, gender }: { nickname?: string; gender?: string }) {
  return (
    <>
      <label>Nickname<input name="nickname" required maxLength={30} pattern=".*\S.*" defaultValue={nickname} /></label>
      <fieldset className="gender">
        <legend>Gender</legend>
        {Object.entries(GENDERS).map(([v, t]) => (
          <label key={v}>
            <input type="radio" name="gender" value={v} required defaultChecked={gender === v} />
            <span style={{ color: ICONS[v][0] }}>
              <svg viewBox="0 0 8 8" width="32" height="32" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
                {ICONS[v][1].flatMap((r, y) => [...r].map((c, x) => c === "#" && <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />))}
              </svg>
              {t}
            </span>
          </label>
        ))}
      </fieldset>
    </>
  );
}
