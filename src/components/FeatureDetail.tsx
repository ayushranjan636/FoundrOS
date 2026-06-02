"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { features, accentText, accentBg } from "@/lib/content";

export default function FeatureDetail() {
  return (
    <div className="space-y-6">
      {features.map((feature, i) => {
        const reversed = i % 2 === 1;
        return (
          <motion.section
            key={feature.id}
            id={feature.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="scroll-mt-28 overflow-hidden rounded-[var(--radius-ios-xl)] border border-line bg-surface ios-shadow"
          >
            <div
              className={`grid items-center gap-8 p-8 md:grid-cols-2 md:gap-12 md:p-12 ${
                reversed ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div>
                <div
                  className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${accentBg[feature.accent]}`}
                >
                  <feature.icon
                    size={26}
                    className={accentText[feature.accent]}
                  />
                </div>
                <p
                  className={`mb-2 text-[13px] font-semibold uppercase tracking-[0.16em] ${accentText[feature.accent]}`}
                >
                  {feature.tagline}
                </p>
                <h3 className="text-3xl font-bold tracking-tight text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-4 text-[17px] leading-relaxed text-faint">
                  {feature.description}
                </p>
              </div>

              <div className="rounded-[var(--radius-ios-lg)] bg-fill p-6 md:p-8">
                <ul className="space-y-3.5">
                  {feature.items.map((li) => (
                    <li
                      key={li}
                      className="flex items-center gap-3 text-[15px] font-medium text-muted"
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${accentBg[feature.accent]}`}
                      >
                        <Check
                          size={14}
                          className={accentText[feature.accent]}
                        />
                      </span>
                      {li}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.section>
        );
      })}
    </div>
  );
}
