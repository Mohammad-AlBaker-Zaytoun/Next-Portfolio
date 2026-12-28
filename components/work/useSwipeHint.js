import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Once someone has moved between projects, the hint stays away until the
// page is loaded again.
let learned = false;

// Shows that the cards can be moved: a small label, and the top card sliding
// aside and back, twice. With reduced motion only the label shows.
export const useSwipeHint = (active) => {
  const reduced = useReducedMotion();
  const [label, setLabel] = useState(null);
  const [peek, setPeek] = useState(false);
  const timers = useRef([]);
  const first = useRef(active);

  const stop = () => {
    timers.current.forEach(clearTimeout);
    setLabel(null);
  };

  useEffect(() => {
    if (learned) return;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const at = (ms, fn) => timers.current.push(setTimeout(fn, ms));
    // The page itself fades in after 2.4 seconds.
    at(3000, () => setLabel(touch ? "Swipe" : "Drag"));
    if (!reduced) {
      at(3400, () => setPeek(true));
      at(7600, () => setPeek(true));
    }
    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, [reduced]);

  // Any way of changing project counts, the lines and the keyboard included.
  useEffect(() => {
    if (active === first.current) return;
    first.current = active;
    learned = true;
    stop();
    setPeek(false);
  }, [active]);

  return { label, peek, stop, endPeek: () => setPeek(false) };
};
