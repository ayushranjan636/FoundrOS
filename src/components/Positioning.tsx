"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";
import { positioning } from "@/lib/content";

export default function Positioning() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="rounded-[var(--radius-ios-lg)] border border-line bg-surface p-8 ios-shadow"
      >
        <p className="mb-6 text-[13px] font-semibold uppercase tracking-[0.16em] text-ios-red">
          Don&apos;t call them
        </p>
        <ul className="space-y-4">
          {positioning.dont.map((term) => (
            <li
              key={term}
              className="flex items-center gap-3 text-lg font-medium text-faint line-through decoration-ios-red/40"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ios-red/10">
                <X size={16} className="text-ios-red" />
              </span>
              {term}
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="rounded-[var(--radius-ios-lg)] border border-line bg-surface p-8 ios-shadow"
      >
        <p className="mb-6 text-[13px] font-semibold uppercase tracking-[0.16em] text-ios-green">
          Call them
        </p>
        <ul className="space-y-4">
          {positioning.do.map((term) => (
            <li
              key={term}
              className="flex items-center gap-3 text-lg font-medium text-foreground"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ios-green/10">
                <Check size={16} className="text-ios-green" />
              </span>
              {term}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
