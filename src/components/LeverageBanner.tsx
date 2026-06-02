"use client";

import { motion } from "framer-motion";
import { audiences } from "@/lib/content";

export default function LeverageBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden rounded-[var(--radius-ios-xl)] p-10 text-center md:p-16"
      style={{
        background:
          "radial-gradient(120% 120% at 50% 0%, #1c1c2e 0%, #0a0a14 60%, #000 100%)",
      }}
    >
      <div className="pointer-events-none absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-ios-indigo/25 blur-3xl" />
      <p className="relative text-[13px] font-semibold uppercase tracking-[0.18em] text-ios-teal">
        One Founder. Infinite Leverage.
      </p>
      <h3 className="relative mt-4 text-3xl font-bold tracking-tight text-white md:text-[2.75rem] md:leading-[1.1]">
        Transform a single founder into
        <br className="hidden md:block" /> an entire organization.
      </h3>
      <p className="relative mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-white/70">
        FoundrOS gives you an entire team without the overhead of traditional
        hiring.
      </p>
      <div className="relative mt-8 flex flex-wrap items-center justify-center gap-2.5">
        {audiences.map((a) => (
          <span
            key={a}
            className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[14px] font-medium text-white/85 backdrop-blur"
          >
            {a}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
