import { useEffect, useRef, type RefObject } from "react";
import { prefersReducedMotion } from "./useInViewOnce";

/**
 * Hover-to-replay.
 *
 * Mark an area with `data-replay="<ms>"`. When the mouse enters it (or it is tapped
 * on a touch screen), a "replay" event fires on it, at most once per <ms>, so a
 * replay is never cut off half-way. Animations inside subscribe with `useReplay`.
 */
const REPLAY = "replay";
const lockedUntil = new WeakMap<Element, number>();

const fire = (zone: HTMLElement) => {
  const now = performance.now();
  if ((lockedUntil.get(zone) ?? 0) > now || prefersReducedMotion()) return;
  lockedUntil.set(zone, now + (Number(zone.dataset.replay) || 1500));
  zone.dispatchEvent(new Event(REPLAY));
};

/** One delegated listener for the whole page; call once from App. */
export function useReplayTriggers() {
  useEffect(() => {
    const zoneOf = (t: EventTarget | null) =>
      (t as Element | null)?.closest?.("[data-replay]") as HTMLElement | null;

    // Mouse / pen: fire when the pointer enters a zone from outside it.
    const onOver = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const zone = zoneOf(e.target);
      if (zone && !(e.relatedTarget instanceof Node && zone.contains(e.relatedTarget))) fire(zone);
    };
    // Touch: a tap replays (pointerup doesn't fire after a scroll gesture). Taps on links
    // and buttons inside the zone keep their own meaning.
    const onUp = (e: PointerEvent) => {
      if (e.pointerType !== "touch" || (e.target as Element).closest?.("a,button")) return;
      const zone = zoneOf(e.target);
      if (zone) fire(zone);
    };

    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerup", onUp, { passive: true });
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerup", onUp);
    };
  }, []);
}

/** Calls `onReplay(el)` whenever the nearest `[data-replay]` zone around `ref` replays. */
export function useReplay<T extends HTMLElement>(ref: RefObject<T>, onReplay: (el: T) => void) {
  const cb = useRef(onReplay);
  cb.current = onReplay;

  useEffect(() => {
    const el = ref.current;
    const zone = el?.closest("[data-replay]");
    if (!el || !zone) return;
    const handler = () => cb.current(el);
    zone.addEventListener(REPLAY, handler);
    return () => zone.removeEventListener(REPLAY, handler);
  }, [ref]);
}

/** Snap a `.viz` subtree back to its start state, then let its transitions run again. */
export const restartViz = (el: HTMLElement) => {
  el.classList.add("viz-reset");
  void el.offsetWidth; // flush styles so the reset state is applied before we release it
  el.classList.remove("viz-reset");
};

/** Restart CSS keyframe animations on matching descendants. */
export const restartAnimations = (el: HTMLElement, selector: string) => {
  el.querySelectorAll<HTMLElement>(selector).forEach((n) => {
    n.style.animation = "none";
    void n.offsetWidth;
    n.style.animation = "";
  });
};
