import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAdmin } from "@/lib/admin";
import { getSites, type Site } from "@/lib/traefik";

export const metadata: Metadata = { title: "Private", robots: { index: false } };

const otherLinks = [
  ["Spaceship DNS", "https://www.spaceship.com/application/advanced-dns-application/manage/matthewengineering.com/"],
  ["Google Cloud Console", "https://console.cloud.google.com/"],
  ["Railway", "https://railway.com/dashboard/"],
  ["Tailwind Cheat Sheet", "https://nerdcave.com/tailwind-cheat-sheet"],
  ["Trendshift", "https://trendshift.io/"],
];

function LinkList({ title, links }: { title: string; links: string[][] }) {
  return (
    <section className="card flex flex-col gap-4">
      <h2>{title}</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6">
        {links.map(([label, href]) => (
          <li key={href}>
            <a className="block py-2 text-lg break-words hover:underline" href={href} target="_blank" rel="noopener noreferrer">{label}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function PrivatePage() {
  if (!(await getAdmin())) notFound();

  const sites: Site[] | null = await getSites().catch((e) => {
    console.error("Traefik route list:", e);
    return null;
  });
  const links = (signIn: boolean) => sites!.filter((s) => s.signIn === signIn).map((s) => [s.label, `https://${s.host}`]);

  return (
    <main className="bg-gray-200 min-h-screen">
      <div className="max-w-5xl mx-auto flex flex-col gap-y-8 py-10 px-5">
        {sites ? (
          <>
            <LinkList title="Behind sign-in" links={links(true)} />
            <LinkList title="Public" links={links(false)} />
          </>
        ) : (
          <section className="card">Couldn’t read the site list from Traefik. Reload to try again.</section>
        )}
        <LinkList title="Other links" links={otherLinks} />
      </div>
    </main>
  );
}
