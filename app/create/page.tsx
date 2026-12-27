import Oren from "../Oren";
import { requireUser } from "@/lib/auth";

export default async function Page({ searchParams }: { searchParams: Promise<{ to?: string }> }) {
  const to = (await searchParams).to?.slice(0, 60) ?? "";
  const user = await requireUser(to ? `/create?to=${encodeURIComponent(to)}` : "/create");
  return <Oren START="edit" ME={user.name.slice(0, 60)} TO={to} />;
}
