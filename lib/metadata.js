export const siteUrl = "https://www.zaytoun.dev";

const ogImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Mohammad Zaytoun, Senior Software Engineer",
};

// Title, description and link preview for one page.
// "./" is the address of the page being rendered.
export const pageMetadata = ({ title, description, images = [ogImage] }) => ({
  title,
  description,
  alternates: { canonical: "./" },
  openGraph: {
    title,
    description,
    url: "./",
    siteName: "Mohammad Zaytoun",
    type: "website",
    images,
  },
  twitter: { card: "summary_large_image", title, description, images },
});
