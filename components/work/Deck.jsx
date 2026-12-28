"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef } from "react";
import DragCursor from "./DragCursor";
import Picture from "./Picture";
import Ticks from "./Ticks";
import { stageHeight, wrap } from "./shared";
import { useSwipeHint } from "./useSwipeHint";

const pose = (offset) =>
  offset < 0
    ? { x: "-125%", y: 30, rotate: -16, scale: 1, opacity: 0 }
    : {
        x: offset * 16,
        y: offset * -13,
        rotate: offset * 1.6,
        scale: 1 - offset * 0.035,
        opacity: offset > 3 ? 0 : 1,
      };

const variants = {
  enter: (dir) => pose(dir > 0 ? 4 : -1),
  exit: (dir) => pose(dir > 0 ? -1 : 4),
};

// Same look as the label that follows the mouse, which replaces it on hover.
const Hint = ({ text }) => (
  <span
    aria-hidden
    className="absolute right-3 top-1/2 -mt-9 pointer-events-none transition-opacity [@media(hover:hover)]:group-hover/stage:opacity-0"
  >
    <AnimatePresence>
      {text && (
        <motion.span
          key="hint"
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.4 }}
          transition={{ duration: 0.25 }}
          className="w-[72px] h-[72px] rounded-full bg-accent text-primary text-sm font-bold flex items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
        >
          {text}
        </motion.span>
      )}
    </AnimatePresence>
  </span>
);

const spring = { type: "spring", stiffness: 260, damping: 28 };

// The hint: the top card moves aside far enough to show the next one.
const aside = { ...pose(0), x: [0, -92, -92, 0], rotate: [0, -4, -4, 0] };
const asideTiming = {
  duration: 1.7,
  times: [0, 0.35, 0.55, 1],
  ease: "easeInOut",
};

// A pile of cards: flick the top one away and the next comes forward.
const Deck = ({ active, dir, go }) => {
  const hint = useSwipeHint(active);
  const dragged = useRef(false);

  const settle = (_, { offset, velocity }) => {
    hint.endPeek();
    const push = offset.x + velocity.x * 0.2;
    if (push < -90) go(active + 1, 1);
    else if (push > 90) go(active - 1, -1);
  };

  return (
    <>
      <DragCursor className={stageHeight}>
        <div className="absolute inset-0 pt-[40px] pr-[54px]">
          <div className="relative w-full h-full">
            <AnimatePresence initial={false} custom={dir}>
              {[-1, 0, 1, 2, 3].map((offset) => {
                const index = wrap(active + offset);
                return (
                  <motion.div
                    key={index}
                    custom={dir}
                    variants={variants}
                    initial="enter"
                    animate={offset === 0 && hint.peek ? aside : pose(offset)}
                    exit="exit"
                    transition={
                      offset === 0 && hint.peek ? asideTiming : spring
                    }
                    onAnimationComplete={() =>
                      offset === 0 && !dragged.current && hint.endPeek()
                    }
                    onPointerDown={() => (dragged.current = false)}
                    onPanStart={() => {
                      dragged.current = true;
                      hint.stop();
                    }}
                    // A swipe that starts on a card behind counts too.
                    onPanEnd={offset > 0 ? settle : undefined}
                    drag={offset === 0 ? "x" : false}
                    dragSnapToOrigin
                    dragElastic={1}
                    dragConstraints={{ left: 0, right: 0 }}
                    whileDrag={{ rotate: -3, scale: 1.02 }}
                    onDragEnd={settle}
                    // A tap works too: the top card gives way to the next one.
                    onTap={() =>
                      !dragged.current && go(active + (offset || 1), 1)
                    }
                    style={{
                      zIndex: 10 - offset,
                      touchAction: "pan-y",
                      pointerEvents: offset < 0 ? "none" : "auto",
                    }}
                    className="absolute inset-0 overflow-hidden bg-[#232329] border border-white/20 shadow-[0_10px_40px_rgba(0,0,0,0.45)]"
                  >
                    <Picture index={index} />
                    <span
                      className="absolute inset-0 bg-primary transition-opacity duration-300 pointer-events-none"
                      style={{ opacity: Math.max(0, offset) * 0.16 }}
                    />
                    {offset === 0 && <Hint text={hint.label} />}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </DragCursor>
      <Ticks active={active} go={(i) => go(i, i > active ? 1 : -1)} />
    </>
  );
};

export default Deck;
