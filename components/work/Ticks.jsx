"use client";

import { useRef, useState } from "react";
import { projects } from "@/lib/projects";
import { barHeight, count } from "./shared";

// One thin line per project. Click, tap or slide along it to jump.
const Ticks = ({ active, go }) => {
  const ref = useRef(null);
  const [hover, setHover] = useState(null);
  const focus = hover ?? active;

  const at = (e) => {
    const box = ref.current.getBoundingClientRect();
    const i = Math.floor(((e.clientX - box.left) / box.width) * count);
    return Math.min(count - 1, Math.max(0, i));
  };

  return (
    <div className={`flex items-end gap-5 pt-3 ${barHeight}`}>
      <div
        ref={ref}
        role="slider"
        tabIndex={0}
        aria-label="Project"
        aria-valuemin={1}
        aria-valuemax={count}
        aria-valuenow={active + 1}
        aria-valuetext={projects[active].title}
        className="relative flex-1 h-full flex items-end cursor-pointer touch-none select-none outline-none focus-visible:ring-1 focus-visible:ring-accent"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setHover(at(e));
          go(at(e));
        }}
        onPointerMove={(e) => {
          const i = at(e);
          setHover(i);
          if (e.buttons && i !== active) go(i);
        }}
        onPointerUp={(e) => e.pointerType !== "mouse" && setHover(null)}
        onPointerCancel={() => setHover(null)}
        onPointerLeave={() => setHover(null)}
      >
        {projects.map((p, i) => {
          const near = Math.max(0, 1 - Math.abs(i - focus) / 4);
          return (
            <span
              key={p.num}
              className="flex-1 flex justify-center items-end h-full"
            >
              <span
                style={{ transform: `scaleY(${0.3 + near * 0.7})` }}
                className={`block w-[2px] h-[26px] origin-bottom transition-all duration-300 ${
                  i === active ? "bg-accent" : "bg-white/30"
                }`}
              />
            </span>
          );
        })}
        {hover !== null && hover !== active && (
          <span
            style={{
              left: `${((hover + 0.5) / count) * 100}%`,
              transform: `translateX(-${((hover + 0.5) / count) * 100}%)`,
            }}
            className="absolute bottom-[30px] whitespace-nowrap text-xs leading-none text-white bg-primary px-1 py-1"
          >
            {projects[hover].title}
          </span>
        )}
      </div>
      <span className="text-sm leading-none text-white/60 tabular-nums">
        <span className="text-accent">{projects[active].num}</span> / {count}
      </span>
    </div>
  );
};

export default Ticks;
