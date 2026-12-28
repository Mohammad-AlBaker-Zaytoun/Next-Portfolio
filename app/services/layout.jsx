import { pageMetadata } from "@/lib/metadata";

// The page itself runs in the browser, so its title is set here.
export const metadata = pageMetadata({
  title: "Services | Mohammad Zaytoun",
  description:
    "Full-stack web and mobile development, APIs and SQL Server databases, WhatsApp and CPaaS integrations, payments, Linux servers and technical consulting.",
});

const ServicesLayout = ({ children }) => children;

export default ServicesLayout;
