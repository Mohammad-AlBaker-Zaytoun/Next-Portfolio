import Image from "next/image";
import { projects } from "@/lib/projects";
import { imageSizes, wrap } from "./shared";

const Picture = ({ index }) => (
  <Image
    src={projects[wrap(index)].image}
    fill
    sizes={imageSizes}
    loading="eager"
    draggable={false}
    className="object-cover select-none pointer-events-none"
    alt=""
  />
);

export default Picture;
