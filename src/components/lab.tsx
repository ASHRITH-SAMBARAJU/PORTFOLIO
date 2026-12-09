import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Fade-and-rise once when scrolled into view. */
export const Reveal = ({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) => {
  // Reduced-motion users get a plain fade: <MotionConfig reducedMotion="user"> in App drops the movement.
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/** Numbered section heading: "01 / about" label, big title, optional lede. */
export const SectionHeader = ({
  index,
  label,
  title,
  lede,
}: {
  index: string;
  label: string;
  title: ReactNode;
  lede?: ReactNode;
}) => (
  <Reveal className="mb-14 md:mb-20">
    <div className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
      <span className="text-signal">{index}</span>
      <span className="h-px w-10 bg-white/15" />
      <span>{label}</span>
    </div>
    <h2 className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-zinc-50 md:text-6xl">
      {title}
    </h2>
    {lede && <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 md:text-lg">{lede}</p>}
  </Reveal>
);

export const Container = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
);
