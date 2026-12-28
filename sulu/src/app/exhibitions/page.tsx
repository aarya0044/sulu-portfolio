import { exhibitions } from "@/content/site";

export const metadata = { title: "Exhibitions" };

export default function Exhibitions() {
  return (
    <section className="px-6 py-16 md:px-10 md:py-24">
      <h1 className="font-display text-5xl font-light md:text-7xl">Exhibitions</h1>
      {exhibitions.length === 0 ? (
        <p className="mt-10 max-w-md text-lg text-midnight/70">Exhibition history will appear here soon.</p>
      ) : (
        <ul className="mt-12 divide-y divide-midnight/15">
          {exhibitions.map((e) => (
            <li key={e.title + e.year} className="flex gap-8 py-5">
              <span className="w-16 font-display text-2xl">{e.year}</span>
              <span><span className="font-display text-2xl">{e.title}</span><br />{e.venue}{e.place ? `, ${e.place}` : ""}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
