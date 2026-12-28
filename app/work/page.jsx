"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/projects";
import Deck from "@/components/work/Deck";
import { wrap } from "@/components/work/shared";

// The text leaves quickly and the new one comes in line by line.
const lines = {
  hide: (dir) => ({ opacity: 0, x: dir * -14, transition: { duration: 0.12 } }),
  show: { opacity: 1, x: 0, transition: { staggerChildren: 0.045 } },
};
const line = {
  hide: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

const Work = () => {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const [start, setStart] = useState(0);
  const project = projects[active];

  // Always the latest project, for keys pressed faster than the page redraws.
  const latest = useRef(0);
  latest.current = active;

  // /work#lebanon-in-3d opens on that project, for the way back from its page.
  useEffect(() => {
    const page = `/work/${window.location.hash.slice(1)}`;
    const index = projects.findIndex((p) => p.page === page);
    if (index > 0) {
      setActive(index);
      setStart(index);
    }
  }, []);

  const go = (index, direction) => {
    const next = wrap(index);
    latest.current = next;
    setDir(direction);
    setActive(next);
    remember(next);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowRight") go(latest.current + 1, 1);
      if (e.key === "ArrowLeft") go(latest.current - 1, -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const remember = (index) => {
    // Keep the project in the address, so the browser's Back button returns to it.
    const page = projects[index].page;
    const hash = page ? `#${page.split("/").pop()}` : "";
    window.history.replaceState(window.history.state, "", `/work${hash}`);
  };

  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
        }}
        className="[overflow-y:clip] pt-2 pb-8 lg:py-4 lg:min-h-[calc(100dvh-108px)] xl:min-h-[calc(100dvh-140px)] flex flex-col lg:justify-center xl:px-0"
      >
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row lg:gap-[30px]">
            {/* Same height as the cards, with the buttons pinned to the bottom,
              so nothing moves from one project to the next. */}
            <div className="w-full lg:w-[50%] lg:h-[var(--work-h)] flex flex-col order-2 lg:order-none">
              <AnimatePresence mode="wait" initial={false} custom={dir}>
                <motion.div
                  key={active}
                  custom={dir}
                  variants={lines}
                  initial="hide"
                  animate="show"
                  exit="hide"
                  className="flex flex-col gap-4 lg:gap-[clamp(8px,2vh,18px)] h-full"
                >
                  <motion.div
                    variants={line}
                    className="flex flex-row items-center gap-5 lg:flex-col lg:items-start lg:gap-[clamp(10px,2.4vh,22px)] short:flex-row short:items-center short:gap-5"
                  >
                    <div className="text-6xl lg:text-[clamp(52px,10vh,84px)] leading-none font-extrabold text-transparent text-outline">
                      {project.num}
                    </div>
                    <h2 className="text-[28px] sm:text-[36px] lg:text-[clamp(26px,4.9vh,36px)] font-bold leading-none text-white group-hover:text-accent transition-all duration-500">
                      {project.title}
                    </h2>
                  </motion.div>
                  <motion.h3
                    variants={line}
                    className="capitalize leading-none text-white group-hover:text-accent transition-all duration-500"
                  >
                    {project.category} Project
                  </motion.h3>
                  <motion.p
                    variants={line}
                    className="text-white/60 leading-7 lg:leading-[clamp(22px,3.6vh,30px)] short:text-[15px]"
                  >
                    {project.short || project.description}
                  </motion.p>
                  <motion.ul
                    variants={line}
                    className="flex flex-wrap gap-x-4 gap-y-1 leading-7"
                  >
                    {project.stack.map((item, index) => {
                      return (
                        <li
                          key={index}
                          className="text-lg lg:text-[clamp(16px,2.6vh,20px)] text-accent"
                        >
                          {item.name}
                          {index !== project.stack.length - 1 && ","}
                        </li>
                      );
                    })}
                  </motion.ul>
                  <div className="border border-white/20 lg:mt-auto"></div>
                  <motion.div
                    variants={line}
                    className="flex items-center gap-3 sm:gap-4 min-h-[56px] lg:min-h-[clamp(44px,8vh,60px)]"
                  >
                    {project.page && (
                      <Button
                        asChild
                        variant="outline"
                        size="lg"
                        className="px-4 tracking-[1px] sm:px-8 sm:tracking-[2px] lg:h-[clamp(44px,8vh,56px)]"
                      >
                        <Link href={project.page}>
                          {project.pageLabel || "Project details"}
                        </Link>
                      </Button>
                    )}
                    {project.live && (
                      <TooltipProvider delayDuration={100}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Link
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title}: live project`}
                              className="shrink-0 w-[56px] h-[56px] lg:w-[clamp(44px,8vh,60px)] lg:h-[clamp(44px,8vh,60px)] rounded-full bg-white/5 flex justify-center items-center group"
                            >
                              <BsArrowUpRight className="text-white text-2xl group-hover:text-accent" />
                            </Link>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Live project</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    )}
                    {project.github && (
                      <TooltipProvider delayDuration={100}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Link
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title}: github repository`}
                              className="shrink-0 w-[56px] h-[56px] lg:w-[clamp(44px,8vh,60px)] lg:h-[clamp(44px,8vh,60px)] rounded-full bg-white/5 flex justify-center items-center group"
                            >
                              <BsGithub className="text-white text-2xl group-hover:text-accent" />
                            </Link>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Github repository</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    )}
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="w-full min-w-0 mb-6 lg:mb-0 lg:w-[50%]">
              {/* The key gives a project opened from the address a fresh pile. */}
              <Deck key={start} active={active} dir={dir} go={go} />
            </div>
          </div>
        </div>
      </motion.section>
    </MotionConfig>
  );
};

export default Work;
