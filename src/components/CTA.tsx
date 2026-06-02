"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CONSOLE_LOGIN_URL } from "@/lib/content";

export default function CTA({
  eyebrow = "Ready to scale?",
  title = "Build your AI company today.",
  description = "One founder. Infinite leverage. Your entire organization — designed, deployed, and running in minutes.",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <section id="cta" className="scroll-mt-28 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[var(--radius-ios-xl)] p-12 text-center md:p-16"
          style={{
            background:
              "linear-gradient(135deg, #0a84ff 0%, #5e5ce6 55%, #bf5af2 100%)",
            boxShadow: "0 24px 64px rgba(10, 132, 255, 0.35)",
          }}
        >
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-white/10 blur-3xl" />

          <p className="relative text-[13px] font-semibold uppercase tracking-[0.18em] text-white/75">
            {eyebrow}
          </p>
          <h2 className="relative mt-4 text-3xl font-bold tracking-tight text-white md:text-5xl">
            {title}
          </h2>
          <p className="relative mx-auto mt-5 max-w-lg text-[17px] leading-relaxed text-white/85">
            {description}
          </p>

          <div className="relative mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={CONSOLE_LOGIN_URL}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-[15px] font-semibold text-ios-blue transition-transform duration-200 hover:scale-[1.03]"
              style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.18)" }}
            >
              Get Started
              <ArrowRight size={18} />
            </a>
            <a
              href="/features"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-8 py-4 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-white/10"
            >
              Explore Features
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
