import Oren from "../Oren";
import { requireUser } from "@/lib/auth";
import { getProfile } from "@/lib/profile";
import { redirect } from "next/navigation";

export default async function Page({ searchParams }: { searchParams: Promise<{ to?: string }> }) {
  const to = (await searchParams).to?.slice(0, 60) ?? "";
  const user = await requireUser(to ? `/create?to=${encodeURIComponent(to)}` : "/create");
  const p = await getProfile(user.id);
  if (!p) redirect(`/profil?next=${encodeURIComponent(to ? `/create?to=${encodeURIComponent(to)}` : "/create")}`);
  return <Oren START="edit" ME={p.nickname} TO={to} />;
}
