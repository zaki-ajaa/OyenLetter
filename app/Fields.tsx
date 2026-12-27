import { GENDERS } from "@/lib/profile";

export default function Fields({ nickname, gender }: { nickname?: string; gender?: string }) {
  return (
    <>
      <label>Nickname<input name="nickname" required maxLength={30} pattern=".*\S.*" defaultValue={nickname} /></label>
      <label>Gender
        <select name="gender" required defaultValue={gender ?? ""}>
          <option value="" disabled>Pilih dulu</option>
          {Object.entries(GENDERS).map(([v, t]) => <option key={v} value={v}>{t}</option>)}
        </select>
      </label>
    </>
  );
}
