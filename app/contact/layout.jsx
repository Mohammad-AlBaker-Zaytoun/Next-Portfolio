import { pageMetadata } from "@/lib/metadata";

// The page itself runs in the browser, so its title is set here.
export const metadata = pageMetadata({
  title: "Contact | Mohammad Zaytoun",
  description:
    "Contact Mohammad Zaytoun about a full-time remote role, a web or mobile project, or a messaging and payment integration.",
});

const ContactLayout = ({ children }) => children;

export default ContactLayout;
