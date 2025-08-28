"use client"

import { CheckCheck, FileCheck, Gauge, ScanLine, Shield } from "lucide-react"

const items = [
  {
    title: "Proof-of-Authorization Scanning",
    desc: "Upload or verify ownership to ensure ethical, permitted assessments.",
    Icon: Shield,
  },
  {
    title: "OWASP-Aligned Safe Testing",
    desc: "Automated checks mapped to OWASP Top 10 with safe test routines.",
    Icon: ScanLine,
  },
  {
    title: "Sandbox Exploit Verification",
    desc: "Potential findings validated in a secure sandbox to reduce noise.",
    Icon: CheckCheck,
  },
  {
    title: "Safety Score & Fix Plan",
    desc: "Get a clear score, prioritized issues, and actionable remediation.",
    Icon: Gauge,
  },
  {
    title: "Compliance-Ready Evidence",
    desc: "Exportable artifacts and audit trails for stakeholders and audits.",
    Icon: FileCheck,
  },
]

export function Features() {
  return (
    <section id="features" aria-label="Key Features" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <h2 className="text-balance text-center text-3xl font-semibold md:text-4xl">Built for Security Teams</h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-foreground/70">
        Precision scanning, ethical verification, and evidence you can ship to stakeholders.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map(({ title, desc, Icon }) => (
          <div
            key={title}
            className="rounded-xl border border-foreground/10 bg-foreground/[0.04] p-5 backdrop-blur-sm transition hover:border-[color:var(--sp-primary)]/40 hover:shadow-[0_0_24px_rgba(0,246,255,0.18)]"
          >
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-md border border-foreground/10 bg-foreground/[0.06] shadow-[0_0_18px_rgba(0,194,168,0.22)]">
              <Icon className="h-5 w-5" style={{ color: "var(--sp-secondary)" }} />
            </div>
            <h3 className="text-lg font-medium">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/70">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
