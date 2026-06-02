"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { teamTypes, accentText, accentBg } from "@/lib/content";

export default function TeamsGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {teamTypes.map((team, i) => (
        <motion.div
          key={team.name}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
          className="rounded-[var(--radius-ios-lg)] border border-line bg-surface p-7 ios-shadow transition-all duration-300 hover:-translate-y-1 hover:ios-shadow-lg"
        >
          <div
            className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${accentBg[team.accent]}`}
          >
            <team.icon size={22} className={accentText[team.accent]} />
          </div>
          <h3 className="mb-4 text-lg font-semibold text-foreground">
            {team.name}
          </h3>
          <div className="flex flex-wrap gap-2">
            {team.tasks.map((task) => (
              <span
                key={task}
                className="rounded-full bg-fill px-3 py-1.5 text-[13px] font-medium text-muted"
              >
                {task}
              </span>
            ))}
          </div>
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45 }}
        className="flex flex-col justify-center rounded-[var(--radius-ios-lg)] border border-dashed border-line-strong bg-fill/50 p-7"
      >
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-ios-blue to-ios-purple">
          <Sparkles size={22} className="text-white" />
        </div>
        <h3 className="mb-2 text-lg font-semibold text-foreground">
          Design Your Own
        </h3>
        <p className="text-[14px] leading-relaxed text-faint">
          Build a completely custom organization tailored to exactly how your
          business operates.
        </p>
      </motion.div>
    </div>
  );
}
