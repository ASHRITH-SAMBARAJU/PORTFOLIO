import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Github, Linkedin, Loader2, Mail, MapPin, Send } from "lucide-react";
import { Container, Reveal, SectionHeader } from "./lab";
import { links, profile } from "@/data/site";

const FORM_ENDPOINT = "https://formspree.io/f/xqablgep";

const fieldClass =
  "mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-[15px] text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-signal/60 focus:outline-none focus:ring-0";

type Status = "idle" | "sending" | "sent" | "error";

const ContactSection = () => {
  const [status, setStatus] = useState<Status>("idle");

  // Submit in the background so visitors stay on the page; falls back to a normal
  // form POST if JavaScript is unavailable.
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const channels = [
    { href: links.email, label: "Email", value: profile.email, Icon: Mail },
    { href: links.linkedin, label: "LinkedIn", value: "in/ashrith-sambaraju", Icon: Linkedin },
    { href: links.github, label: "GitHub", value: "ASHRITH-SAMBARAJU", Icon: Github },
  ];

  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/[0.06] py-24 md:py-32">
      <div
        className="pointer-events-none absolute -bottom-48 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-signal/[0.06] blur-[120px]"
        aria-hidden
      />
      <Container className="relative">
        <SectionHeader
          index="07"
          label="contact"
          title={
            <>
              Have a model to ship? <span className="text-zinc-500">Let's talk.</span>
            </>
          }
          lede="Open to roles and collaborations in computer vision, MLOps and applied ML. I usually reply within a day."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <Reveal className="flex flex-col gap-3">
            {channels.map(({ href, label, value, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="spot panel panel-hover group flex items-center gap-4 p-5"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 text-zinc-300 transition-colors group-hover:border-signal/40 group-hover:text-signal">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="label block">{label}</span>
                  <span className="mt-0.5 block truncate text-zinc-100">{value}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-600 transition-colors group-hover:text-zinc-200" />
              </a>
            ))}
            <div className="panel flex items-center gap-4 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 text-zinc-300">
                <MapPin className="h-5 w-5" />
              </span>
              <span>
                <span className="label block">Based in</span>
                <span className="mt-0.5 block text-zinc-100">{profile.location} · onsite / hybrid / remote</span>
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form action={FORM_ENDPOINT} method="POST" onSubmit={onSubmit} className="panel p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm text-zinc-400">
                  Name
                  <input name="name" type="text" required autoComplete="name" placeholder="Your name" className={fieldClass} />
                </label>
                <label className="block text-sm text-zinc-400">
                  Email
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    className={fieldClass}
                  />
                </label>
              </div>
              <label className="mt-5 block text-sm text-zinc-400">
                Message
                <textarea
                  name="message"
                  required
                  rows={6}
                  placeholder="What are you working on?"
                  className={`${fieldClass} resize-y`}
                />
              </label>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm" role="status" aria-live="polite">
                  {status === "sent" && (
                    <span className="inline-flex items-center gap-1.5 text-signal">
                      <Check className="h-4 w-4" /> Thanks! Your message is on its way.
                    </span>
                  )}
                  {status === "error" && (
                    <span className="text-red-400">
                      Couldn't send. Please email me directly at {profile.email}.
                    </span>
                  )}
                </p>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-signal px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-signal-dim disabled:opacity-60"
                >
                  {status === "sending" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  {status === "sending" ? "Sending…" : "Send message"}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
};

export default ContactSection;
