import { Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { site } from "@/content/site";

export const metadata = { title: "Contact" };

export default function Contact() {
  const c = site.contact;
  const rows = [
    { Icon: MapPin, text: c.address, href: undefined },
    { Icon: Phone, text: c.phone, href: undefined },
    { Icon: Mail, text: c.email, href: `mailto:${c.email}` },
  ];
  return (
    <section className="mx-auto grid max-w-6xl gap-16 px-6 py-16 md:grid-cols-2 md:px-10 md:py-24">
      <div>
        <h1 className="font-display text-5xl font-light md:text-7xl">Contact</h1>
        <p className="mt-8 max-w-md text-lg">{c.intro}</p>
        <ul className="mt-10 space-y-5">
          {rows.map(({ Icon, text, href }) => (
            <li key={text} className="flex items-start gap-4">
              <Icon size={18} strokeWidth={1.25} className="mt-1.5 shrink-0" />
              {href ? <a href={href} className="underline-offset-4 hover:underline">{text}</a> : <span>{text}</span>}
            </li>
          ))}
        </ul>
        {c.socials.length > 0 && (
          <ul className="mt-8 flex gap-6 text-[12px] uppercase tracking-[0.14em]">
            {c.socials.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}
          </ul>
        )}
      </div>
      <ContactForm />
    </section>
  );
}
