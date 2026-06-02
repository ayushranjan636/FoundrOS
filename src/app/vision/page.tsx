import type { Metadata } from "next";
import { Infinity as InfinityIcon, Users, Clock, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Vision from "@/components/Vision";
import LeverageBanner from "@/components/LeverageBanner";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import { autopilotActions } from "@/lib/content";

const principles = [
  {
    icon: Layers,
    title: "An operating system",
    body: "Not a feature or an app — the foundational layer companies are built and run on.",
    accent: "text-ios-blue",
    bg: "bg-ios-blue/10",
  },
  {
    icon: Users,
    title: "Alongside humans",
    body: "AI workforces that collaborate with your team, not replace the people who matter.",
    accent: "text-ios-purple",
    bg: "bg-ios-purple/10",
  },
  {
    icon: Clock,
    title: "Operating 24/7",
    body: "Always-on employees that monitor, decide, and execute while you sleep.",
    accent: "text-ios-green",
    bg: "bg-ios-green/10",
  },
  {
    icon: InfinityIcon,
    title: "Infinite leverage",
    body: "One founder, scaled into an entire organization — without the overhead of hiring.",
    accent: "text-ios-orange",
    bg: "bg-ios-orange/10",
  },
];

export const metadata: Metadata = {
  title: "Vision",
  description:
    "FoundrOS is the operating system for modern companies — where founders build, manage, and scale entire AI workforces that run 24/7.",
};

export default function VisionPage() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-ios-indigo/10 blur-3xl" />
        <div className="absolute bottom-0 -right-40 h-[420px] w-[420px] rounded-full bg-ios-purple/8 blur-3xl" />
      </div>

      <Navbar />

      <PageHeader
        eyebrow="Long-Term Vision"
        title="The operating system for"
        highlight="modern companies"
        description="Where founders build, manage, and scale entire AI workforces that operate alongside humans and run business operations 24/7."
      />

      <section className="px-6 pb-8 pt-4">
        <Vision />
      </section>

      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="The Principles"
            title="What we're"
            highlight="building toward"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="h-full rounded-[var(--radius-ios-lg)] border border-line bg-surface p-7 ios-shadow">
                  <div
                    className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${p.bg}`}
                  >
                    <p.icon size={22} className={p.accent} />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    {p.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-faint">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-4">
        <div className="mx-auto max-w-6xl">
          <LeverageBanner />
        </div>
      </section>

      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="Run on Autopilot"
            title="Your employees don't"
            highlight="wait for commands"
            description="They act proactively — across everything that keeps a company moving."
          />
          <Reveal className="mt-12">
            <div className="flex flex-wrap justify-center gap-3">
              {autopilotActions.map((action) => (
                <span
                  key={action}
                  className="rounded-full border border-line bg-surface px-5 py-2.5 text-[15px] font-medium text-muted ios-shadow"
                >
                  {action}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  );
}
