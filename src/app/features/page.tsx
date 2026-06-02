import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import FeatureDetail from "@/components/FeatureDetail";
import SectionHeading from "@/components/SectionHeading";
import Integrations from "@/components/Integrations";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Create employees, build teams, delegate work, join meetings, connect your tools, and run on autopilot — everything FoundrOS can do.",
};

export default function FeaturesPage() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-ios-blue/10 blur-3xl" />
        <div className="absolute top-1/2 -left-40 h-[420px] w-[420px] rounded-full bg-ios-purple/8 blur-3xl" />
      </div>

      <Navbar />

      <PageHeader
        eyebrow="Features"
        title="Everything your AI company needs to"
        highlight="operate"
        description="Design custom employees, assign responsibilities, define reporting structures, and watch your AI company run 24/7."
      />

      <section className="px-6 pb-8">
        <div className="mx-auto max-w-6xl">
          <FeatureDetail />
        </div>
      </section>

      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Integrations"
            title="Works where your"
            highlight="business already operates"
            description="Connect the tools you use every day. Your AI workforce plugs straight into your existing stack."
          />
          <div className="mt-12">
            <Integrations />
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  );
}
