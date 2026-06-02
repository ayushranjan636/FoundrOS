import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import FeatureGrid from "@/components/FeatureGrid";
import LeverageBanner from "@/components/LeverageBanner";
import Positioning from "@/components/Positioning";
import OrgChart from "@/components/OrgChart";
import Differentiators from "@/components/Differentiators";
import Vision from "@/components/Vision";
import LearnMore from "@/components/LearnMore";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="animate-float absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-ios-blue/10 blur-3xl" />
        <div className="absolute top-1/3 -left-40 h-[500px] w-[500px] rounded-full bg-ios-purple/8 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-ios-teal/8 blur-3xl" />
      </div>

      <Navbar />
      <Hero />

      <section id="features" className="scroll-mt-28 px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Platform"
            title="Everything you need to run"
            highlight="an AI company"
            description="Design custom employees, assign responsibilities, define reporting structures, and watch your AI company operate around the clock."
          />
          <div className="mt-14">
            <FeatureGrid />
          </div>
          <LearnMore href="/features" label="Explore all features" />
          <div className="mt-16">
            <LeverageBanner />
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="Product Positioning"
            title="Not tools."
            highlight="A workforce."
            description="The language matters. These are employees you manage — not features you toggle."
          />
          <div className="mt-14">
            <Positioning />
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="AI Organizational Chart"
            title="Every employee can manage"
            highlight="other employees"
          />
          <div className="mt-14">
            <OrgChart />
          </div>
        </div>
      </section>

      <section id="differentiators" className="scroll-mt-28 px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="What Makes FoundrOS Different"
            title="Features that set us"
            highlight="truly apart"
          />
          <div className="mt-14">
            <Differentiators />
          </div>
          <LearnMore href="/differentiators" label="See what sets us apart" />
        </div>
      </section>

      <section id="vision" className="scroll-mt-28 px-6 py-20 md:py-28">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="Long-Term Vision"
            title="The operating system for"
            highlight="modern companies"
          />
          <div className="mt-14">
            <Vision />
          </div>
          <LearnMore href="/vision" label="Read the full vision" />
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  );
}
