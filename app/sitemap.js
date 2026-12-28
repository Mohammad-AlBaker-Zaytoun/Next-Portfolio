import { siteUrl } from "@/lib/metadata";
import { projectPages } from "@/lib/project-pages";

const sitemap = () =>
  [
    "/",
    "/work",
    "/work/websites",
    ...Object.keys(projectPages).map((slug) => `/work/${slug}`),
    "/services",
    "/resume",
    "/contact",
  ].map((path) => ({ url: new URL(path, siteUrl).href }));

export default sitemap;
