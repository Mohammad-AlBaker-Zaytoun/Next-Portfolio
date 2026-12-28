import { siteUrl } from "@/lib/metadata";

const robots = () => ({
  rules: { userAgent: "*", allow: "/", disallow: "/api/" },
  sitemap: `${siteUrl}/sitemap.xml`,
});

export default robots;
