"use client";

import { motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import Link from "next/link";
import Image from "next/image";
import WorkSliderBtns from "@/components/WorkSliderBtns";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/projects";

const Work = () => {
  const [active, setActive] = useState(0);
  const project = projects[active];

  const swiperRef = useRef(null);

  // /work#lebanon-in-3d opens on that project, for the way back from its page.
  useEffect(() => {
    const page = `/work/${window.location.hash.slice(1)}`;
    const index = projects.findIndex((p) => p.page === page);
    if (index > 0) swiperRef.current?.slideTo(index, 0);
  }, []);

  const handleSlideChange = (swiper) => {
    setActive(swiper.activeIndex);
    // Keep the project in the address, so the browser's Back button returns to it.
    const page = projects[swiper.activeIndex].page;
    const hash = page ? `#${page.split("/").pop()}` : "";
    window.history.replaceState(window.history.state, "", `/work${hash}`);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
      }}
      className="pt-2 pb-8 lg:py-4 lg:min-h-[calc(100dvh-108px)] xl:min-h-[calc(100dvh-140px)] flex flex-col lg:justify-center xl:px-0"
    >
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row lg:gap-[30px]">
          {/* Same height as the slider, with the buttons pinned to the bottom,
              so nothing moves from one project to the next. */}
          <div className="w-full lg:w-[50%] lg:h-[var(--work-h)] flex flex-col order-2 lg:order-none">
            <div className="flex flex-col gap-4 lg:gap-[clamp(8px,2vh,18px)] h-full">
              <div className="flex flex-row items-center gap-5 lg:flex-col lg:items-start lg:gap-[clamp(10px,2.4vh,22px)] short:flex-row short:items-center short:gap-5">
                <div className="text-6xl lg:text-[clamp(52px,10vh,84px)] leading-none font-extrabold text-transparent text-outline">
                  {project.num}
                </div>
                <h2 className="text-[28px] sm:text-[36px] lg:text-[clamp(26px,4.9vh,36px)] font-bold leading-none text-white group-hover:text-accent transition-all duration-500">
                  {project.title}
                </h2>
              </div>
              <h3 className="capitalize leading-none text-white group-hover:text-accent transition-all duration-500">
                {project.category} Project
              </h3>
              <p className="text-white/60 leading-7 lg:leading-[clamp(22px,3.6vh,30px)] short:text-[15px]">
                {project.short || project.description}
              </p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1 leading-7">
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
              </ul>
              <div className="border border-white/20 lg:mt-auto"></div>
              <div className="flex items-center gap-3 sm:gap-4 min-h-[56px] lg:min-h-[clamp(44px,8vh,60px)]">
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
              </div>
            </div>
          </div>
          <div className="w-full lg:w-[50%]">
            <Swiper
              spaceBetween={30}
              slidesPerView={1}
              className="lg:h-[var(--work-h)] mb-6 lg:mb-0"
              onSwiper={(swiper) => (swiperRef.current = swiper)}
              onSlideChange={handleSlideChange}
            >
              {projects.map((project, index) => {
                return (
                  <SwiperSlide key={index} className="w-gull">
                    <div className="h-[min(78vw,34vh)] min-h-[200px] md:h-[42vh] lg:h-[calc(var(--work-h)-60px)] relative group flex justify-center items-center">
                      <div className="absolute top-0 bottom-0 w-full h-full bg-black/10 z-10"></div>
                      <div className="relative w-full h-full">
                        <Image
                          src={project.image}
                          fill
                          sizes="(min-width: 960px) 50vw, 100vw"
                          loading={
                            Math.abs(index - active) <= 2 ? "eager" : "lazy"
                          }
                          className="object-cover"
                          alt=""
                        />
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
              <WorkSliderBtns
                containerStyles="flex gap-2 absolute right-0 bottom-[calc(50%_-_22px)] lg:bottom-0 z-20 w-full justify-between lg:w-max lg:justify-normal"
                btnStyles="bg-accent hover:bg-accent-hover text-primary text-[22px] w-[44px] h-[44px] flex justify-center items-center transition-all"
              />
            </Swiper>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Work;
