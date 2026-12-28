import Image from "next/image";
import Link from "next/link";
import { BsArrowDownRight } from "react-icons/bs";
import FadeIn from "@/components/FadeIn";
import { Button } from "@/components/ui/button";
import { websites } from "@/lib/projects";

const title = "Websites for local businesses | Mohammad Zaytoun";
const description =
  "19 websites for local businesses, in Arabic and English, from perfume houses and garages to clinics, bakeries and florists.";
const images = [websites[0].image];

export const metadata = {
  title,
  description,
  openGraph: { title, description, images },
  twitter: { card: "summary_large_image", title, description, images },
};

const Websites = () => (
  <FadeIn className="min-h-[80vh] py-12">
    <div className="container mx-auto">
      <h1 className="text-[36px] sm:text-[42px] font-bold leading-none mb-6">
        Websites for local businesses
      </h1>
      <p className="max-w-[700px] text-white/60 mb-[60px]">
        {websites.length} websites, each in Arabic (right to left) and English,
        with the tools its trade needs. Open any of them to try it.
      </p>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-[60px]">
        {websites.map((site, index) => (
          <li key={site.title} className="flex flex-col gap-6 group relative">
            <div className="relative aspect-[1200/944] overflow-hidden">
              <Image
                src={site.image}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                loading={index < 8 ? "eager" : "lazy"}
                className="object-cover"
                alt=""
              />
            </div>
            <div className="w-full flex justify-between items-center">
              <div className="text-5xl font-extrabold text-outline text-transparent group-hover:text-outline-hover transition-all duration-500">
                {site.num}
              </div>
              <Link
                href={site.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${site.title}`}
                className="w-[70px] h-[70px] rounded-full bg-white group-hover:bg-accent transition-all duration-500 flex justify-center items-center hover:-rotate-45 after:absolute after:inset-0"
              >
                <BsArrowDownRight className="text-primary text-3xl" />
              </Link>
            </div>
            <h2 className="text-[28px] sm:text-[36px] font-bold leading-none text-white group-hover:text-accent transition-all duration-500">
              {site.title}
            </h2>
            <p className="text-white/60">{site.description}</p>
            <div className="border-b border-white/20 w-full mt-auto"></div>
          </li>
        ))}
      </ul>
      <div className="mt-[60px]">
        <Button asChild variant="outline" size="lg">
          <Link href="/work#websites">Back to work</Link>
        </Button>
      </div>
    </div>
  </FadeIn>
);

export default Websites;
