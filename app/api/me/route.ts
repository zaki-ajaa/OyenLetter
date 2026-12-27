import { currentUser } from "@/lib/auth";
import { getProfile } from "@/lib/profile";

export async function GET() {
  const u = await currentUser();
  if (!u) return Response.json({ name: null });
  const p = await getProfile(u.id);
  return Response.json({ name: p?.nickname ?? u.name, needsProfile: !p });
}
