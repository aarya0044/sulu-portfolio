import Image from "next/image";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import BotanicalAmbient from "@/components/BotanicalAmbient";
import ContactForm from "@/components/ContactForm";
import GalleryWall from "@/components/GalleryWall";
import HeroSection from "@/components/HeroSection";
import HorizontalGallery from "@/components/HorizontalGallery";
import MagneticButton from "@/components/MagneticButton";
import Reveal from "@/components/Reveal";
import ScrollProgress from "@/components/ScrollProgress";
import ScrollTransformScene from "@/components/ScrollTransformScene";
import Signature from "@/components/Signature";
import { exhibitions, site } from "@/content/site";

const link = "inline-flex items-center gap-3 border-b border-midnight pb-1 text-[12px] font-medium uppercase tracking-[0.14em]";

export default function Home() {
  const c = site.contact;
  const contactRows = [
    { Icon: MapPin, text: c.address, href: undefined },
    { Icon: Phone, text: c.phone, href: undefined },
    { Icon: Mail, text: c.email, href: `mailto:${c.email}` },
  ];

  return (
    <div className="relative overflow-x-clip">
      <ScrollProgress />
      <BotanicalAmbient />

      {/* 1. Full-Stage Museum Hero */}
      <HeroSection />

      {/* 1b. Editorial Intro Banner */}
      <section className="bg-ivory px-6 py-20 text-center md:px-10 md:py-28">
        <Reveal className="mx-auto max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.26em] text-gold">Nature-Inspired Visual Artist</p>
          <h1 className="mt-4 font-display text-5xl font-light leading-[1.05] md:text-7xl">
            Art inspired by <em>nature</em>
          </h1>
          <div className="mx-auto my-6 h-px w-12 bg-gold" />
          <p className="mx-auto max-w-xl text-base leading-relaxed text-midnight/80 md:text-lg">{site.intro}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-6">
            <MagneticButton href="#gallery" className={link}>
              Explore Selected Works <ArrowRight size={15} />
            </MagneticButton>
            <a href="#about" className="text-[12px] font-medium uppercase tracking-[0.14em] text-midnight/65 hover:text-midnight">
              About the Artist
            </a>
          </div>
        </Reveal>
      </section>

      {/* 1c. Scroll-Triggered Artwork Transformation */}
      <ScrollTransformScene />

      {/* 2. About the Artist (Offset Gold-Framed Portrait + Parallax Watermark) */}
      <section
        id="about"
        className="relative scroll-mt-16 overflow-hidden bg-gradient-to-b from-sage/20 via-sage/30 to-ivory px-6 py-24 md:px-10 md:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-fixed bg-center opacity-15"
          style={{ backgroundImage: "url('/artworks/lotus-butterflies.jpg')" }}
        />

        <div className="relative z-20 mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <p className="text-[11px] uppercase tracking-[0.26em] text-gold">The Artist</p>
            <h2 className="mt-2 font-display text-4xl font-light md:text-5xl">About the artist</h2>
            <div className="mx-auto mt-5 h-px w-12 bg-gold" />
          </div>

          <div className="grid items-center gap-12 md:grid-cols-12">
            <Reveal className="flex flex-col items-center gap-6 md:col-span-5">
              <div className="relative">
                <div aria-hidden="true" className="absolute -left-3 -top-3 h-full w-full border border-gold/60" />
                <div className="relative overflow-hidden bg-ivory p-2 shadow-sm">
                  <Image
                    src="/artist/portrait.jpg"
                    alt="Portrait of Sulakshana Dharmadhikari"
                    width={320}
                    height={400}
                    className="aspect-[3/4] w-64 object-cover md:w-72"
                  />
                </div>
              </div>
              <Signature tone="dark" />
            </Reveal>

            <Reveal delay={0.1} className="md:col-span-7">
              <div className="rounded-sm border border-midnight/10 bg-ivory/80 p-8 shadow-sm backdrop-blur-md md:p-12">
                <p className="font-display text-2xl font-light leading-snug md:text-3xl">{site.intro}</p>
                {site.bio ? (
                  <p className="mt-6 max-w-prose text-lg">{site.bio}</p>
                ) : (
                  <p className="mt-6 text-sm text-midnight/60">Artist biography to be added.</p>
                )}
                <a href="#contact" className={`mt-8 ${link}`}>
                  Get in touch <ArrowRight size={16} />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Selected Works (Horizontal Scroll + Floating Matted Grid) */}
      <HorizontalGallery />
      <GalleryWall />

      {/* 3b. Parallax Quote Band */}
      <section className="relative flex min-h-[300px] items-center justify-center overflow-hidden px-6 py-20 text-center text-ivory">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-fixed bg-center"
          style={{ backgroundImage: "url('/artworks/pink-lily-pond.jpg')" }}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-midnight/65" />
        <Reveal className="relative z-10 mx-auto max-w-2xl">
          <blockquote className="font-display text-3xl font-light italic leading-relaxed md:text-4xl">
            “{site.quote}”
          </blockquote>
          <cite className="mt-5 block text-[11px] not-italic uppercase tracking-[0.26em] text-gold">
            Sulakshana Dharmadhikari
          </cite>
        </Reveal>
      </section>

      {/* 4. Exhibitions */}
      <section
        id="exhibitions"
        className="relative scroll-mt-16 bg-gradient-to-b from-ivory via-blush/15 to-ivory px-6 py-24 md:px-10 md:py-32"
      >
        <div className="relative z-20 mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <p className="text-[11px] uppercase tracking-[0.26em] text-gold">Chronology</p>
            <h2 className="mt-2 font-display text-4xl font-light md:text-5xl">Exhibitions</h2>
            <div className="mx-auto mt-5 h-px w-12 bg-gold" />
          </div>

          {exhibitions.length === 0 ? (
            <div className="mx-auto max-w-md rounded-sm border border-midnight/10 bg-ivory/75 p-8 text-center backdrop-blur-sm">
              <p className="text-lg text-midnight/75">Exhibition history will appear here soon.</p>
            </div>
          ) : (
            <div className="relative mt-12 border-l border-midnight/20 pl-8">
              {exhibitions.slice(0, 10).map((e, i) => (
                <Reveal key={e.title + e.venue + e.year + i} delay={i * 0.04} className="group relative pb-8 last:pb-0">
                  <span className="absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full border border-midnight bg-ivory transition-colors duration-300 group-hover:bg-gold" />
                  <div className="rounded-sm border border-transparent p-4 transition-all duration-300 group-hover:border-midnight/10 group-hover:bg-ivory/70 group-hover:backdrop-blur-sm">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-2xl text-midnight/75">{e.year}</span>
                      <span className="border border-gold/50 px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-gold">
                        {e.type}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-light md:text-3xl">{e.title}</h3>
                    <p className="mt-1 text-sm text-midnight/75">
                      {e.venue}
                      {e.place ? `, ${e.place}` : ""}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. Contact */}
      <section
        id="contact"
        className="relative scroll-mt-16 overflow-hidden bg-gradient-to-b from-ivory via-sage/20 to-sage/30 px-6 py-24 md:px-10 md:py-32"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-15">
          <Image
            src="/artworks/pink-lily-pond.jpg"
            alt=""
            fill
            sizes="100vw"
            className="scale-110 object-cover blur-2xl"
          />
        </div>

        <div className="relative z-20 mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <p className="text-[11px] uppercase tracking-[0.26em] text-gold">Inquiries</p>
            <h2 className="mt-2 font-display text-4xl font-light md:text-5xl">Contact</h2>
            <div className="mx-auto mt-5 h-px w-12 bg-gold" />
          </div>

          <div className="grid gap-12 md:grid-cols-12 md:gap-16">
            <Reveal className="md:col-span-5">
              <p className="max-w-md text-lg">{c.intro}</p>
              <ul className="mt-10 space-y-5">
                {contactRows.map(({ Icon, text, href }) => (
                  <li key={text} className="flex items-start gap-4">
                    <Icon size={18} strokeWidth={1.25} className="mt-1.5 shrink-0 text-gold" />
                    {href ? (
                      <a href={href} className="underline-offset-4 hover:underline">
                        {text}
                      </a>
                    ) : (
                      <span>{text}</span>
                    )}
                  </li>
                ))}
              </ul>
              {c.socials.length > 0 && (
                <ul className="mt-8 flex gap-6 text-[12px] uppercase tracking-[0.14em]">
                  {c.socials.map((s) => (
                    <li key={s.href}>
                      <a href={s.href}>{s.label}</a>
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>

            <Reveal delay={0.1} className="md:col-span-7">
              <div className="rounded-sm border border-midnight/10 bg-ivory/80 p-6 shadow-sm backdrop-blur-md md:p-10">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
