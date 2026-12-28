"use client";

import { motion } from "framer-motion";

// The fade every page starts with once the stairs have passed.
const FadeIn = ({ children, className }) => (
  <motion.section
    initial={{ opacity: 0 }}
    animate={{
      opacity: 1,
      transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
    }}
    className={className}
  >
    {children}
  </motion.section>
);

export default FadeIn;
