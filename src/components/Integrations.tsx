"use client";

import { motion } from "framer-motion";
import { integrations } from "@/lib/content";

export default function Integrations() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {integrations.map((tool, i) => (
        <motion.div
          key={tool.name}
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: (i % 4) * 0.05 }}
          className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-5 py-4 ios-shadow transition-transform duration-200 hover:-translate-y-0.5"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-fill">
            <tool.icon size={18} className="text-foreground" />
          </span>
          <span className="text-[15px] font-medium text-foreground">
            {tool.name}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
