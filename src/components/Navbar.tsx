import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navItems, RESUME_PATH } from "@/data/site";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in the middle of the viewport. The hero (#top) and
  // unlisted sections (e.g. #process) are observed too, so the highlight clears when
  // you're somewhere that has no nav link instead of sticking on the last one.
  useEffect(() => {
    const ids = new Set(navItems.map((n) => n.id));
    const sections = Array.from(document.querySelectorAll<HTMLElement>("#top, main section[id]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(ids.has(e.target.id) ? e.target.id : ""));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Mobile menu: lock page scroll while open, close on Escape or when the viewport
  // grows past the md breakpoint (where the menu is hidden), and manage focus.
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    const mq = window.matchMedia("(min-width: 768px)");
    const onWide = () => mq.matches && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    mq.addEventListener("change", onWide);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      mq.removeEventListener("change", onWide);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      {/* reading progress */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 h-[2px] origin-left bg-signal shadow-[0_0_12px_rgb(190_242_100/0.6)]"
        aria-hidden
      />
      <nav
        aria-label="Primary"
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl border px-4 transition-all duration-300 sm:px-5 ${
          scrolled || open
            ? "border-white/10 bg-ink/75 shadow-[0_8px_30px_rgb(0,0,0,0.35)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <a href="#top" className="group flex items-center gap-2.5" aria-label="Ashrith Sambaraju, home">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.04] font-display text-sm font-bold text-zinc-50 transition-colors group-hover:border-signal/50">
            AS
          </span>
          <span className="hidden font-mono text-xs text-zinc-400 sm:inline">
            ashrith<span className="text-signal">.</span>ml
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "location" : undefined}
                className={`relative rounded-lg px-3 py-2 text-sm transition-colors ${
                  active === item.id ? "text-zinc-50" : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {item.label}
                {active === item.id && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-px bg-signal" aria-hidden />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={RESUME_PATH}
            target="_blank"
            rel="noopener"
            className="hidden items-center gap-1.5 rounded-lg bg-signal px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-signal-dim sm:inline-flex"
          >
            Resume <ArrowUpRight className="h-4 w-4" />
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-controls="mobile-menu"
            className="-mr-1.5 grid h-11 w-11 place-items-center rounded-lg border border-white/10 text-zinc-200 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" ref={panelRef} className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-ink/95 p-3 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === item.id ? "location" : undefined}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 hover:bg-white/5 ${
                    active === item.id ? "text-signal" : "text-zinc-200"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={RESUME_PATH}
            target="_blank"
            rel="noopener"
            className="mt-2 flex items-center justify-center gap-1.5 rounded-xl bg-signal py-3 font-medium text-ink"
          >
            Resume <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
