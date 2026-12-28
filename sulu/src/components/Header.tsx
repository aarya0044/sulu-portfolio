"use client";
import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav } from "@/content/site";

export default function Header({ logo }: { logo: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("#home");

  useEffect(() => {
    const ids = nav.map(([, href]) => href.slice(1));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 h-16 bg-midnight text-ivory">
      <div className="flex h-full items-center justify-between px-6 md:px-10">
        <a
          href="#home"
          aria-label="Sulu, home"
          onClick={() => {
            setOpen(false);
            setActiveId("#home");
          }}
          className="flex items-center"
        >
          {logo}
        </a>
        <nav className="hidden gap-8 md:flex" aria-label="Main">
          {nav.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setActiveId(href)}
              className="group relative py-1 text-[12px] font-medium uppercase tracking-[0.14em]"
            >
              {label}
              <span
                className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-ivory transition-transform duration-300 ${
                  activeId === href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </a>
          ))}
        </nav>
        <button
          className="md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            aria-label="Mobile"
            className="fixed inset-x-0 bottom-0 top-16 flex flex-col gap-6 bg-midnight px-6 pt-10 md:hidden"
          >
            {nav.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => {
                  setOpen(false);
                  setActiveId(href);
                }}
                className="font-display text-4xl font-light"
              >
                {label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
