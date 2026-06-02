"use client";

import { motion } from "framer-motion";

export default function PageHeader({
  eyebrow,
  title,
  highlight,
  description,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
}) {
  return (
    <header className="relative px-6 pt-36 pb-12 text-center md:pt-44 md:pb-16">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-1.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-ios-blue"
      >
        {eyebrow}
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="mx-auto max-w-3xl text-[2.5rem] font-bold leading-[1.08] tracking-tight text-foreground md:text-[3.75rem]"
      >
        {title}
        {highlight && (
          <>
            {" "}
            <span className="ios-gradient-text">{highlight}</span>
          </>
        )}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="mx-auto mt-6 max-w-2xl text-[18px] leading-relaxed text-faint"
      >
        {description}
      </motion.p>
    </header>
  );
}
