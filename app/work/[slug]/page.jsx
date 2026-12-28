import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";
import FadeIn from "@/components/FadeIn";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/projects";
import { projectPages } from "@/lib/project-pages";

export const dynamicParams = false;

export const generateStaticParams = () =>
  Object.keys(projectPages).map((slug) => ({ slug }));

const find = (slug) => {
  const page = projectPages[slug];
  const project = projects.find((p) => p.page === `/work/${slug}`);
  return page && project && { ...project, ...page };
};

export const generateMetadata = ({ params }) => {
  const project = find(params.slug);
  if (!project) return {};
  const title = `${project.title} | Mohammad Zaytoun`;
  return {
    title,
    description: project.line,
    openGraph: { title, description: project.line, images: [project.image] },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.line,
      images: [project.image],
    },
  };
};

const round =
  "w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center group";

const Section = ({ title, children }) => (
  <section className="flex flex-col gap-[30px]">
    <h2 className="text-4xl font-bold">{title}</h2>
    {children}
  </section>
);

const Card = ({ children }) => (
  <li className="bg-[#232329] py-6 px-8 rounded-xl flex flex-col gap-2">
    {children}
  </li>
);

const ProjectPage = ({ params }) => {
  const project = find(params.slug);
  if (!project) notFound();

  return (
    <FadeIn className="min-h-[80vh] py-12 xl:px-0">
      <div className="container mx-auto flex flex-col gap-[80px]">
        <div className="flex flex-col xl:flex-row gap-[30px]">
          <div className="w-full xl:w-[50%] flex flex-col gap-[30px]">
            <div className="text-8xl leading-none font-extrabold text-transparent text-outline">
              {project.num}
            </div>
            <h1 className="text-[42px] font-bold leading-none text-white">
              {project.title}
            </h1>
            <p className="capitalize leading-none text-white -mt-3 mb-2">
              {project.category} Project
            </p>
            <p className="text-white/60">{project.line}</p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {project.stack.map((item, index) => (
                <li key={item.name} className="text-xl text-accent">
                  {item.name}
                  {index !== project.stack.length - 1 && ","}
                </li>
              ))}
            </ul>
            <div className="border border-white/20"></div>
            <div className="flex items-center gap-4">
              {project.live && (
                <Link
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Live project"
                  className={round}
                >
                  <BsArrowUpRight className="text-white text-3xl group-hover:text-accent" />
                </Link>
              )}
              {project.github && (
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Github repository"
                  className={round}
                >
                  <BsGithub className="text-white text-3xl group-hover:text-accent" />
                </Link>
              )}
            </div>
          </div>
          {project.video ? (
            <figure className="w-full xl:w-[50%]">
              <video
                src={project.video.src}
                poster={project.video.poster}
                className="w-full aspect-video bg-black/20"
                controls
                muted
                playsInline
                preload="none"
                aria-label={project.video.caption}
              />
              <figcaption className="text-sm text-white/60 mt-3">
                {project.video.caption}
              </figcaption>
            </figure>
          ) : (
            <div className="relative w-full xl:w-[50%] aspect-[1200/944]">
              <Image
                src={project.image}
                fill
                priority
                sizes="(min-width: 1200px) 50vw, 100vw"
                className="object-cover"
                alt=""
              />
            </div>
          )}
        </div>

        {project.problem && (
          <Section title="The problem">
            <div className="max-w-[800px] flex flex-col gap-4 text-white/60">
              {project.problem.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </Section>
        )}

        {project.built && (
          <Section title="What I built">
            <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-[30px] gap-y-4">
              {project.built.map((text) => (
                <li key={text} className="flex items-baseline gap-3">
                  <span className="w-[6px] h-[6px] rounded-full bg-accent shrink-0 -translate-y-1"></span>
                  <span className="text-white/60">{text}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {project.steps && (
          <Section title="How it works">
            <p className="max-w-[800px] text-white/60">{project.steps.intro}</p>
            <ol className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-[30px]">
              {project.steps.items.map((step, index) => (
                <Card key={step.title}>
                  <span className="text-accent">Step {index + 1}</span>
                  <h3 className="text-xl">{step.title}</h3>
                  <p className="text-white/60">{step.text}</p>
                </Card>
              ))}
            </ol>
          </Section>
        )}

        {project.decisions && (
          <Section title="Decisions">
            <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
              {project.decisions.map((item) => (
                <Card key={item.title}>
                  <h3 className="text-xl text-accent">{item.title}</h3>
                  <p className="text-white/60">{item.text}</p>
                </Card>
              ))}
            </ul>
          </Section>
        )}

        {project.results && (
          <Section title="Results">
            <ul className="flex flex-col md:flex-row gap-[30px]">
              {project.results.map((item) => (
                <li key={item.value} className="flex-1">
                  <p className="text-4xl font-extrabold">{item.value}</p>
                  <p className="text-white/80">{item.text}</p>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {project.pictures && (
          <Section title="Pictures">
            <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
              {project.pictures.map((item) => (
                <li key={item.src}>
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={item.src}
                      fill
                      sizes="(min-width: 960px) 50vw, 100vw"
                      className="object-cover"
                      alt={item.alt}
                    />
                  </div>
                  <p className="text-sm text-white/60 mt-3">{item.caption}</p>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {project.credits && (
          <p className="text-sm text-white/60 -mt-[50px]">{project.credits}</p>
        )}

        <div>
          <Button asChild variant="outline" size="lg">
            <Link href={`/work#${params.slug}`}>Back to work</Link>
          </Button>
        </div>
      </div>
    </FadeIn>
  );
};

export default ProjectPage;
