import Link from "next/link";
import { TAGLINE } from "@/lib/content";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Teams", href: "/teams" },
      { label: "Differentiators", href: "/differentiators" },
      { label: "Vision", href: "/vision" },
    ],
  },
  {
    title: "Build",
    links: [
      { label: "Create Employees", href: "/features#create-employees" },
      { label: "Build Teams", href: "/teams" },
      { label: "AI Meeting Room", href: "/differentiators#ai-meeting-room" },
      { label: "Marketplace", href: "/differentiators#marketplace" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/vision" },
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 pb-10 pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-ios-blue to-ios-indigo text-sm font-bold text-white">
                F
              </div>
              <span className="text-[17px] font-semibold text-foreground">
                FoundrOS
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-faint">
              {TAGLINE}. Build, manage, and scale entire AI workforces that run
              24/7.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="mb-4 text-[13px] font-semibold uppercase tracking-wider text-faint">
                {col.title}
              </p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[14px] font-medium text-muted transition-colors hover:text-ios-blue"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 md:flex-row">
          <p className="text-[13px] text-faint">
            © {new Date().getFullYear()} FoundrOS. All rights reserved.
          </p>
          <p className="text-[13px] text-faint">
            One founder. Infinite leverage.
          </p>
        </div>
      </div>
    </footer>
  );
}
