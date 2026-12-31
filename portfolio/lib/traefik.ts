export type Site = { host: string; label: string; signIn: boolean };
type Router = { rule?: string; middlewares?: string[]; status?: string };

const DOMAIN = "matthewengineering.com";

// One link per hostname. Only routers that serve a whole host count, which leaves out sign-in
// callbacks, API paths and refused wildcards. Old names that only redirect are left out too.
export function sitesFrom(routers: Router[]): Site[] {
  const sites = new Map<string, Site>();
  for (const r of routers) {
    const host = r.rule?.match(/^Host\(`([^`]+)`\)$/)?.[1];
    const mws = r.middlewares ?? [];
    if (!host || host === DOMAIN || r.status === "disabled" || mws.some((m) => /-to-|^deny(@|$)/.test(m))) continue;
    sites.set(host, { host, label: host.replace(`.${DOMAIN}`, ""), signIn: mws.some((m) => m.startsWith("rauthy-")) });
  }
  return [...sites.values()].sort((a, b) => a.label.localeCompare(b.label));
}

// Traefik's read-only router list, on a port that only containers on the VPS can reach.
export async function getSites(): Promise<Site[]> {
  const base = process.env.TRAEFIK_API ?? "http://traefik:8082";
  const r = await fetch(`${base}/api/http/routers?per_page=1000`, { cache: "no-store", signal: AbortSignal.timeout(3000) });
  if (!r.ok) throw new Error(`Traefik answered ${r.status}`);
  return sitesFrom(await r.json());
}
