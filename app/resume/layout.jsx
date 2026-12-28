import { pageMetadata } from "@/lib/metadata";

// The page itself runs in the browser, so its title is set here.
export const metadata = pageMetadata({
  title: "Resume | Mohammad Zaytoun",
  description:
    "Experience, education, certifications and skills of Mohammad Zaytoun, senior software engineer and team lead in Lebanon.",
});

const ResumeLayout = ({ children }) => children;

export default ResumeLayout;
