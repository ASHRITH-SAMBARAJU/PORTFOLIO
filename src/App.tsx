import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Index from "./pages/Index";
import { useReplayTriggers } from "./hooks/useReplay";

// One pointer listener drives the cursor glow on every `.spot` card.
const useSpotlight = () => {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.(".spot") as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
};

// Shared by the browser entry (main.tsx) and the build-time prerender (entry-server.tsx).
const App = () => {
  useSpotlight();
  useReplayTriggers();
  return (
    <MotionConfig reducedMotion="user">
      <Index />
    </MotionConfig>
  );
};

export default App;
