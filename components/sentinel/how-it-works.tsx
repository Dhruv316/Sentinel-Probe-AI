"use client"

import { RouteIcon, ShieldCheck, ScanLine, Gauge } from "lucide-react"

const steps = [
  {
    title: "Submit App + Authorization",
    desc: "Verify ownership and set scope for ethical testing.",
    Icon: ShieldCheck,
  },
  {
    title: "Auto Route Exploration",
    desc: "Crawler maps routes and inputs to maximize coverage.",
    Icon: RouteIcon,
  },
  {
    title: "Sandbox Testing & Verification",
    desc: "Potential issues safely validated in an isolated sandbox.",
    Icon: ScanLine,
  },
  {
    title: "Safety Score + Fix Plan",
    desc: "Results prioritized with clear, actionable remediation.",
    Icon: Gauge,
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-label="How It Works" className="bg-foreground/[0.03] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-balance text-3xl font-semibold md:text-4xl">How It Works</h2>
        <p className="mt-3 max-w-2xl text-foreground/70">
          A safe, verifiable, and repeatable workflow for modern web apps.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {steps.map(({ title, desc, Icon }, i) => (
            <div key={title} className="relative rounded-xl border border-foreground/10 bg-foreground/[0.04] p-5">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-md border border-foreground/10 bg-foreground/[0.06] shadow-[0_0_18px_rgba(0,246,255,0.22)]">
                <Icon className="h-5 w-5" style={{ color: "var(--sp-primary)" }} />
              </div>
              <h3 className="text-base font-medium">
                {i + 1}. {title}
              </h3>
              <p className="mt-1.5 text-sm text-foreground/70">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
