"use client"

import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Basic (Free)",
    price: "$0",
    period: "",
    features: ["10 scans included", "OWASP Top 10 checks", "Email/PDF report"],
    cta: "Start Free Scan",
    highlight: true,
  },
  {
    name: "Pro",
    price: "$49",
    period: "/mo",
    features: ["Unlimited scans", "Advanced reporting", "Sandbox verification", "Priority support"],
    cta: "Upgrade to Pro",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    features: ["Team features", "Integrations (SSO/SIEM)", "Compliance artifacts", "Dedicated support"],
    cta: "Contact Sales",
  },
]

export function Pricing() {
  return (
    <section id="pricing" aria-label="Pricing" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <h2 className="text-balance text-center text-3xl font-semibold md:text-4xl">Free for Your First 10 Scans</h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-foreground/70">
        Start free, then scale with unlimited scans, advanced reports, and team features.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`rounded-2xl border bg-foreground/[0.05] p-6 backdrop-blur-md transition ${
              p.highlight
                ? "border-[color:var(--sp-primary)]/50 shadow-[0_0_28px_rgba(0,246,255,0.28)]"
                : "border-foreground/10 hover:border-[color:var(--sp-primary)]/30"
            }`}
          >
            <div className="mb-4">
              <h3 className="text-xl font-semibold">{p.name}</h3>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-semibold">{p.price}</span>
              <span className="text-foreground/70">{p.period}</span>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-foreground/80">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span style={{ color: "var(--sp-secondary)" }}>•</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            {p.highlight ? (
              <Button
                className="mt-6 w-full text-black shadow-[0_0_22px_rgba(0,246,255,0.45)] hover:brightness-110"
                style={{ backgroundColor: "var(--sp-primary)" }}
              >
                {p.cta}
              </Button>
            ) : (
              <Button
                variant="outline"
                className="mt-6 w-full border-[color:var(--sp-primary)]/40 bg-transparent text-foreground hover:bg-foreground/[0.06]"
              >
                {p.cta}
              </Button>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
