import { getAdmin } from "@/lib/admin";

// The footer's admin button asks this for the name to show.
export async function GET() {
  const admin = await getAdmin();
  return Response.json(admin, { status: admin ? 200 : 401, headers: { "Cache-Control": "no-store" } });
}
