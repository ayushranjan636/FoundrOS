"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { features, accentText, accentBg } from "@/lib/content";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function FeatureGrid() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
    >
      {features.map((feature) => (
        <motion.div
          key={feature.id}
          variants={item}
          className="group rounded-[var(--radius-ios-lg)] border border-line bg-surface p-7 ios-shadow transition-all duration-300 hover:-translate-y-1 hover:ios-shadow-lg"
        >
          <div
            className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${accentBg[feature.accent]}`}
          >
            <feature.icon size={22} className={accentText[feature.accent]} />
          </div>
          <h3 className="mb-2 text-xl font-semibold text-foreground">
            {feature.title}
          </h3>
          <p className="mb-5 text-[15px] leading-relaxed text-faint">
            {feature.description}
          </p>
          <ul className="space-y-2">
            {feature.items.map((li) => (
              <li
                key={li}
                className="flex items-start gap-2.5 text-[14px] text-muted"
              >
                <Check
                  size={15}
                  className={`mt-0.5 shrink-0 ${accentText[feature.accent]}`}
                />
                {li}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </motion.div>
  );
}
