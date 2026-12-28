import Image from "next/image";
import Link from "next/link";
import { accentWash, collections, sorted } from "@/content/artworks";

export const metadata = { title: "Collections" };

export default function Collections() {
  return (
    <section className="px-6 py-16 md:px-10 md:py-24">
      <h1 className="font-display text-5xl font-light md:text-7xl">Collections</h1>
      <div className="mt-14 space-y-12">
        {collections.map((c) => {
          const works = sorted().filter((a) => a.collection === c.slug);
          return (
            <div key={c.slug} className="grid gap-6 md:grid-cols-12">
              <Link href={`/gallery?c=${c.slug}`} className={`p-8 md:col-span-4 ${accentWash[c.accent]}`}>
                <h2 className="font-display text-4xl font-light">{c.name}</h2>
                <p className="mt-2 text-sm">{works.length} {works.length === 1 ? "work" : "works"}</p>
              </Link>
              <div className="flex items-end gap-4 md:col-span-8">
                {works.map((a) => (
                  <Image key={a.id} src={a.src} alt={a.description} width={a.width} height={a.height} sizes="30vw" className="h-48 w-auto" />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
