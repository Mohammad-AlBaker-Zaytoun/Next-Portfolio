"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useState } from "react";

// A round "Drag" label that follows the mouse over the pictures.
const DragCursor = ({ children, className }) => {
  const [shown, setShown] = useState(false);
  const [down, setDown] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 500, damping: 40 });
  const sy = useSpring(y, { stiffness: 500, damping: 40 });

  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - box.left);
    y.set(e.clientY - box.top);
    if (!shown) {
      sx.jump(e.clientX - box.left);
      sy.jump(e.clientY - box.top);
      setShown(true);
    }
  };

  return (
    <div
      className={`group/stage relative cursor-grab active:cursor-grabbing ${className}`}
      onPointerMove={move}
      onPointerDown={() => setDown(true)}
      onPointerUp={() => setDown(false)}
      onPointerLeave={() => {
        setShown(false);
        setDown(false);
      }}
    >
      {children}
      <motion.div
        aria-hidden
        style={{ x: sx, y: sy }}
        className="absolute left-0 top-0 z-40 pointer-events-none"
      >
        <motion.div
          initial={false}
          animate={{ scale: shown ? (down ? 0.7 : 1) : 0 }}
          transition={{ duration: 0.2 }}
          className="-ml-9 -mt-9 w-[72px] h-[72px] rounded-full bg-accent text-primary text-sm font-bold flex items-center justify-center"
        >
          Drag
        </motion.div>
      </motion.div>
    </div>
  );
};

export default DragCursor;
