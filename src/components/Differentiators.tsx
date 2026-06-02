"use client";

import { motion } from "framer-motion";
import { Megaphone, TrendingUp, Headphones } from "lucide-react";
import { differentiators, accentText, accentBg } from "@/lib/content";

const departments = [
  { icon: Megaphone, name: "Marketing", tasks: "Social · Blog · SEO · Email" },
  { icon: TrendingUp, name: "Sales", tasks: "Leads · Outreach · CRM" },
  { icon: Headphones, name: "Support", tasks: "Tickets · Replies · Escalations" },
];

export default function Differentiators() {
  return (
    <div className="space-y-5">
      {differentiators.map((item, i) => (
        <motion.div
          key={item.id}
          id={item.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: i * 0.04 }}
          className="scroll-mt-28 rounded-[var(--radius-ios-lg)] border border-line bg-surface p-7 ios-shadow md:p-9"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-start">
            <div
              className={`inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${accentBg[item.accent]}`}
            >
              <item.icon size={26} className={accentText[item.accent]} />
            </div>
            <div className="flex-1">
              <div className="mb-2 flex flex-wrap items-center gap-3">
                <h3 className="text-2xl font-semibold text-foreground">
                  {item.title}
                </h3>
                {item.badge && (
                  <span className="rounded-full bg-ios-orange/10 px-3 py-1 text-xs font-semibold text-ios-orange">
                    {item.badge}
                  </span>
                )}
              </div>
              <p className="text-[16px] leading-relaxed text-faint">
                {item.description}
              </p>

              {item.id === "autonomous-departments" && (
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {departments.map((dept) => (
                    <div key={dept.name} className="rounded-2xl bg-fill p-4">
                      <div className="mb-2 flex items-center gap-2">
                        <dept.icon size={16} className="text-ios-green" />
                        <span className="text-sm font-semibold text-foreground">
                          {dept.name}
                        </span>
                      </div>
                      <p className="text-xs text-faint">{dept.tasks}</p>
                    </div>
                  ))}
                </div>
              )}

              {item.chips && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full bg-fill px-4 py-2 text-sm font-medium text-muted"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
