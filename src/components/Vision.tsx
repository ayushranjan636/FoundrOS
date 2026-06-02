"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function Vision() {
  return (
    <motion.blockquote
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative mx-auto max-w-4xl overflow-hidden rounded-[var(--radius-ios-xl)] border border-line bg-surface p-10 ios-shadow-lg md:p-14"
    >
      <Quote size={44} className="absolute left-8 top-8 text-ios-blue/15" />
      <p className="relative text-xl font-medium leading-relaxed text-muted md:text-2xl md:leading-relaxed">
        FoundrOS is the operating system for modern companies — a platform where
        founders build, manage, and scale entire AI workforces that operate
        alongside humans, collaborate autonomously, and run business operations
        24/7.
      </p>
    </motion.blockquote>
  );
}
