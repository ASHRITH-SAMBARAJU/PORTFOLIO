import { ArrowUp } from "lucide-react";
import { Container } from "./lab";
import { links, profile } from "@/data/site";

const Footer = () => (
  <footer className="border-t border-white/[0.06] py-10">
    <Container className="flex flex-col items-center justify-between gap-5 text-sm text-zinc-500 sm:flex-row">
      <p>
        {/* The prerendered year can go stale before the next deploy; let the client's year win without a hydration error. */}
        © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {profile.name} · {profile.role}, {profile.location}
      </p>
      <div className="flex items-center gap-5">
        <a href={links.github} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-200">
          GitHub
        </a>
        <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-200">
          LinkedIn
        </a>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 font-mono text-xs hover:border-white/25 hover:text-zinc-200"
        >
          top <ArrowUp className="h-3 w-3" />
        </a>
      </div>
    </Container>
  </footer>
);

export default Footer;
