import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import TeamsGrid from "@/components/TeamsGrid";
import OrgChart from "@/components/OrgChart";
import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Teams",
  description:
    "Create marketing, sales, support, HR, product, operations, and executive teams — or design your own completely custom AI organization.",
};

export default function TeamsPage() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-40 left-0 h-[500px] w-[500px] rounded-full bg-ios-purple/10 blur-3xl" />
        <div className="absolute top-1/2 -right-40 h-[420px] w-[420px] rounded-full bg-ios-teal/8 blur-3xl" />
      </div>

      <Navbar />

      <PageHeader
        eyebrow="Teams"
        title="Assemble entire"
        highlight="departments"
        description="Spin up specialized teams across every function — or design a completely custom organization tailored to your business."
      />

      <section className="px-6 pb-8 pt-4">
        <div className="mx-auto max-w-6xl">
          <TeamsGrid />
        </div>
      </section>

      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="AI Organizational Chart"
            title="Real structure."
            highlight="Real delegation."
            description="Every employee can manage other employees — with reporting lines and accountability at every level."
          />
          <div className="mt-14">
            <OrgChart />
          </div>
        </div>
      </section>

      <CTA
        eyebrow="Build your team"
        title="Your departments, ready in minutes."
        description="Assemble a full organization of AI employees that collaborate, delegate, and execute around the clock."
      />
      <Footer />
    </main>
  );
}
