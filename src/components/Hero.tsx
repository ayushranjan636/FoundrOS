"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { TAGLINE, CONSOLE_LOGIN_URL } from "@/lib/content";

const team = [
  { name: "Alex Chen", role: "CEO", dept: "Executive", grad: "from-ios-blue to-ios-indigo" },
  { name: "Sarah Kim", role: "Chief of Staff", dept: "Operations", grad: "from-ios-purple to-ios-pink" },
  { name: "Marcus Lee", role: "Head of Growth", dept: "Marketing", grad: "from-ios-green to-ios-teal" },
];

export default function Hero() {
  return (
    <section className="relative px-6 pt-36 pb-16 md:pt-48 md:pb-24">
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-2 text-[13px] font-medium text-muted ios-shadow">
            <Sparkles size={14} className="text-ios-blue" />
            FoundrOS
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 text-[2.75rem] font-bold leading-[1.05] tracking-tight text-foreground md:text-[5rem]"
        >
          Build Your Own
          <br />
          <span className="ios-gradient-text">AI Company</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-xl font-medium text-muted md:text-2xl"
        >
          {TAGLINE}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-faint"
        >
          Create AI employees that think, collaborate, communicate, and execute
          work just like a real startup team.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.36 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a href={CONSOLE_LOGIN_URL} className="ios-button-primary">
            Build Your AI Company
            <ArrowRight size={18} />
          </a>
          <Link href="/features" className="ios-button-secondary">
            See How It Works
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-16 max-w-3xl"
      >
        <div className="glass ios-shadow-lg overflow-hidden rounded-[var(--radius-ios-xl)] p-1.5">
          <div className="rounded-[calc(var(--radius-ios-xl)-6px)] bg-surface p-6 md:p-8">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-ios-red/80" />
                <div className="h-3 w-3 rounded-full bg-ios-orange/80" />
                <div className="h-3 w-3 rounded-full bg-ios-green/80" />
              </div>
              <span className="text-xs font-medium text-faint">
                FoundrOS Dashboard
              </span>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              {team.map((emp, i) => (
                <motion.div
                  key={emp.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + i * 0.12 }}
                  className="rounded-2xl bg-fill p-4 text-left"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${emp.grad} text-sm font-semibold text-white`}
                    >
                      {emp.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {emp.name}
                      </p>
                      <p className="text-xs text-faint">{emp.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-medium text-muted">
                      {emp.dept}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] font-medium text-ios-green">
                      <span className="h-1.5 w-1.5 rounded-full bg-ios-green" />
                      Active
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between rounded-2xl bg-fill px-4 py-3">
              <span className="text-sm text-muted">
                3 employees working · 12 tasks in progress
              </span>
              <Link
                href="/differentiators#ai-meeting-room"
                className="text-xs font-semibold text-ios-blue"
              >
                View org chart →
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
