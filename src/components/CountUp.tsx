import { useCallback, useEffect, useRef } from "react";
import { prefersReducedMotion, useInViewOnce } from "@/hooks/useInViewOnce";
import { useReplay } from "@/hooks/useReplay";

/**
 * Animates the number inside a label like "25M+", "~200" or "94%" from 0 when it
 * scrolls into view, and again whenever its surrounding `[data-replay]` area is
 * hovered. The final text is what's server-rendered, so crawlers and no-JS
 * visitors see the real value.
 *
 * `replayDelay` holds the replay back (e.g. until the detection box reappears).
 */
const CountUp = ({ value, duration = 1400, replayDelay = 0 }: { value: string; duration?: number; replayDelay?: number }) => {
  const [ref, seen] = useInViewOnce<HTMLSpanElement>("0px");
  const started = useRef(false);
  const stop = useRef<() => void>(() => {});

  const run = useCallback(
    (delay = 0) => {
      const el = ref.current;
      const m = value.match(/^(\D*)([\d.,]+)(.*)$/);
      if (!el || !m || prefersReducedMotion()) return;
      stop.current();

      const [, prefix, num, suffix] = m;
      const target = parseFloat(num.replace(/,/g, ""));
      const decimals = num.includes(".") ? num.split(".")[1].length : 0;
      let raf = 0;
      const t0 = performance.now() + delay;
      const tick = (now: number) => {
        const p = Math.max(0, Math.min(1, (now - t0) / duration));
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = `${prefix}${(target * eased).toFixed(decimals)}${suffix}`;
        if (p < 1) raf = requestAnimationFrame(tick);
        else el.textContent = value;
      };
      raf = requestAnimationFrame(tick);
      stop.current = () => {
        cancelAnimationFrame(raf);
        el.textContent = value;
      };
    },
    [ref, value, duration],
  );

  useEffect(() => {
    if (!seen || started.current) return;
    started.current = true;
    run();
  }, [seen, run]);

  useEffect(() => () => stop.current(), []);

  useReplay(ref, () => run(replayDelay));

  return <span ref={ref}>{value}</span>;
};

export default CountUp;
