import { headers } from "next/headers";

// Who is signed in, or null unless they are an admin. Traefik puts Rauthy in front of /private and
// sets these headers itself; on every other path it removes them, so a visitor can't send their own.
export async function getAdmin(): Promise<{ name: string } | null> {
  const h = await headers();
  const groups = (h.get("x-forwarded-user-groups") ?? "").split(/[,|;\s]+/);
  if (!groups.includes("admin")) return null;
  const full = [h.get("x-forwarded-user-given-name"), h.get("x-forwarded-user-family-name")].filter(Boolean).join(" ");
  return { name: full || h.get("x-forwarded-user-pref-username") || "admin" };
}
