"use client";
import { useState } from "react";
import { Loader2 } from "lucide-react";

type F = { name: string; email: string; subject: string; message: string; company: string };
const empty: F = { name: "", email: "", subject: "", message: "", company: "" };
const label = "mb-2 block text-[11px] font-medium uppercase tracking-[0.18em]";
const field = "w-full border border-midnight/25 bg-transparent px-4 py-3 outline-none transition-colors focus:border-midnight";

export default function ContactForm() {
  const [v, setV] = useState<F>(empty);
  const [errs, setErrs] = useState<Partial<Record<keyof F, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [msg, setMsg] = useState("");
  const set = (k: keyof F) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const x: Partial<Record<keyof F, string>> = {};
    if (v.name.trim().length < 2) x.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) x.email = "Please enter a valid email address.";
    if (v.subject.trim().length < 2) x.subject = "Please add a subject.";
    if (v.message.trim().length < 10) x.message = "Please write a little more (at least 10 characters).";
    setErrs(x);
    if (Object.keys(x).length) return;
    setStatus("loading");
    try {
      const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID || "xkjbyjdy";
      const endpoint = `https://formspree.io/f/${formspreeId}`;
      const r = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...v,
          _subject: `${v.name.trim()} — ${v.subject.trim()}`,
          _replyto: v.email.trim(),
        }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || "Something went wrong. Please try again.");
      setStatus("success");
      setV(empty);
    } catch (err) {
      setStatus("error");
      setMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return <div role="status" className="self-start border border-midnight/25 p-8"><p className="font-display text-3xl font-light">Thank you.</p><p className="mt-2">Your message has been sent.</p></div>;
  }
  return (
    <form onSubmit={submit} noValidate className="space-y-7">
      {([["name", "Your Name", "text"], ["email", "Email Address", "email"], ["subject", "Subject", "text"]] as const).map(([k, l, t]) => (
        <div key={k}>
          <label htmlFor={k} className={label}>{l}</label>
          <input id={k} type={t} value={v[k]} onChange={set(k)} className={field} aria-invalid={!!errs[k]} />
          {errs[k] && <p className="mt-1 text-sm text-red-800">{errs[k]}</p>}
        </div>
      ))}
      <div>
        <label htmlFor="message" className={label}>Your Message</label>
        <textarea id="message" rows={6} value={v.message} onChange={set("message")} placeholder="I am interested in…" className={field} aria-invalid={!!errs.message} />
        {errs.message && <p className="mt-1 text-sm text-red-800">{errs.message}</p>}
      </div>
      <input tabIndex={-1} autoComplete="off" aria-hidden value={v.company} onChange={set("company")} className="hidden" name="company" />
      {status === "error" && <p role="alert" className="text-red-800">{msg}</p>}
      <button disabled={status === "loading"} className="inline-flex items-center gap-3 bg-gold px-8 py-4 text-[12px] font-medium uppercase tracking-[0.18em] text-midnight transition-opacity hover:opacity-85 disabled:opacity-60">
        {status === "loading" && <Loader2 className="animate-spin" size={16} />}SEND MESSAGE
      </button>
    </form>
  );
}
