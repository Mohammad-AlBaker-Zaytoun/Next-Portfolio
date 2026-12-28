import { projects } from "@/lib/projects";

export const count = projects.length;
export const wrap = (i) => ((i % count) + count) % count;

export const imageSizes = "(min-width: 960px) 50vw, 100vw";

// The picture area has the same height for every project.
export const stageHeight =
  "h-[min(78vw,34vh)] min-h-[200px] md:h-[42vh] lg:h-[calc(var(--work-h)-60px)]";
export const barHeight = "h-[52px] lg:h-[60px]";
