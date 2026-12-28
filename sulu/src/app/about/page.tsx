import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { site } from "@/content/site";

export const metadata = { title: "About" };

export default function About() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-12 md:px-10 md:py-24">
      <Reveal className="md:col-span-4">
        <Image src="/artist/portrait.jpg" alt="Portrait of Sulakshana Dharmadhikari" width={180} height={180} className="h-[180px] w-[180px]" />
      </Reveal>
      <Reveal delay={0.1} className="md:col-span-8">
        <h1 className="font-display text-5xl font-light md:text-7xl">About the artist</h1>
        <p className="mt-8 font-display text-3xl font-light">{site.intro}</p>
        {site.bio ? <p className="mt-6 max-w-prose text-lg">{site.bio}</p> : <p className="mt-6 text-sm text-midnight/60">Artist biography to be added.</p>}
        <Link href="/contact" className="mt-8 inline-block border-b border-midnight pb-1 text-[12px] font-medium uppercase tracking-[0.14em]">Get in touch</Link>
      </Reveal>
    </section>
  );
}
