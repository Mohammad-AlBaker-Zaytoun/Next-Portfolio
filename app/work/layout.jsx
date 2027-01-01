import { pageMetadata } from "@/lib/metadata";

// The page itself runs in the browser, so its title is set here.
export const metadata = pageMetadata({
  title: "Work and projects | Mohammad Zaytoun",
  description:
    "Projects by Mohammad Zaytoun: a CPaaS platform, the KALLEMO WhatsApp inbox, Lebanon in 3D, a road danger trainer, e-commerce stores, open-source SDKs and websites for local businesses.",
});

const WorkLayout = ({ children }) => children;

export default WorkLayout;
