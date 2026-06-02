import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Differentiators from "@/components/Differentiators";
import Positioning from "@/components/Positioning";
import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Differentiators",
  description:
    "AI Hiring, Company Memory, Autonomous Departments, the AI Meeting Room, and a Marketplace of installable teams — what makes FoundrOS truly different.",
};

export default function DifferentiatorsPage() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-ios-orange/8 blur-3xl" />
        <div className="absolute top-1/2 -left-40 h-[420px] w-[420px] rounded-full bg-ios-blue/8 blur-3xl" />
      </div>

      <Navbar />

      <PageHeader
        eyebrow="Differentiators"
        title="Features that make FoundrOS"
        highlight="truly different"
        description="A genuine multi-employee operating system — not another chatbot. Here's what sets it apart."
      />

      <section className="px-6 pb-8 pt-4">
        <div className="mx-auto max-w-6xl">
          <Differentiators />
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

      <CTA
        eyebrow="See the difference"
        title="Run a true AI company."
        description="Multi-employee meetings, shared memory, autonomous departments — all in one operating system."
      />
      <Footer />
    </main>
  );
}
