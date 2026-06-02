"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { orgLevels, type Accent } from "@/lib/content";

const accentGrad: Record<Accent, string> = {
  blue: "from-ios-blue to-ios-indigo",
  purple: "from-ios-purple to-ios-pink",
  green: "from-ios-green to-ios-teal",
  orange: "from-ios-orange to-ios-red",
  teal: "from-ios-teal to-ios-blue",
  red: "from-ios-red to-ios-orange",
  indigo: "from-ios-indigo to-ios-blue",
  pink: "from-ios-pink to-ios-purple",
};

const width = ["w-40", "w-44", "w-52", "w-60", "w-48"];

export default function OrgChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass ios-shadow-lg rounded-[var(--radius-ios-xl)] p-8 md:p-12"
    >
      <div className="flex flex-col items-center">
        {orgLevels.map((level, i) => (
          <div key={level.role} className="flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className={`${width[i]} rounded-2xl bg-gradient-to-br ${accentGrad[level.accent]} px-5 py-3.5 text-center text-white shadow-lg`}
            >
              <div className="text-[15px] font-semibold">{level.role}</div>
              <div className="text-[11px] font-medium text-white/75">
                {level.note}
              </div>
            </motion.div>
            {i < orgLevels.length - 1 && (
              <div className="flex flex-col items-center py-1.5">
                <div className="h-5 w-px bg-line-strong" />
                <ChevronDown size={14} className="text-faint" />
              </div>
            )}
          </div>
        ))}
      </div>

      <p className="mt-8 text-center text-[15px] text-faint">
        Every employee can manage other employees — a true hierarchical AI
        company with real reporting structures, delegation chains, and
        accountability at every level.
      </p>
    </motion.div>
  );
}
