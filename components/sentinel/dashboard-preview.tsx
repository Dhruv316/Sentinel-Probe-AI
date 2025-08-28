"use client"

import { useMemo } from "react"
import { ResponsiveContainer, XAxis, YAxis, Tooltip, Area, AreaChart } from "recharts"

export function DashboardPreview() {
  const trend = useMemo(
    () => [
      { t: "Mon", s: 70 },
      { t: "Tue", s: 74 },
      { t: "Wed", s: 77 },
      { t: "Thu", s: 79 },
      { t: "Fri", s: 83 },
    ],
    [],
  )

  return (
    <section aria-label="Dashboard Preview" className="bg-foreground/[0.03] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-balance text-3xl font-semibold md:text-4xl">Clarity at a Glance.</h2>
        <p className="mt-3 max-w-2xl text-foreground/70">
          Instant visibility into safety score, trending risk areas, and prioritized remediation across routes.
        </p>

        <div className="mt-8 rounded-xl border border-foreground/10 bg-foreground/[0.04] p-4 backdrop-blur-md shadow-[0_0_36px_rgba(138,77,255,0.20)]">
          <div className="grid gap-4 md:grid-cols-3">
            {/* Gauge (SVG) */}
            <div className="rounded-md border border-foreground/10 bg-background/60 p-4">
              <div className="text-sm text-foreground/70 mb-2">Safety Score</div>
              <div className="flex items-center justify-center">
                <svg width="180" height="100" viewBox="0 0 180 100" aria-label="Safety score gauge">
                  <defs>
                    <linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="var(--sp-secondary)" />
                      <stop offset="100%" stopColor="var(--sp-primary)" />
                    </linearGradient>
                  </defs>
                  <path d="M20 90 A80 80 0 0 1 160 90" fill="none" stroke="url(#g2)" strokeWidth="10" opacity="0.35" />
                  <line x1="90" y1="90" x2="135" y2="70" stroke="var(--sp-primary)" strokeWidth="3" />
                  <circle cx="90" cy="90" r="4" fill="var(--sp-primary)" />
                  <text x="90" y="96" textAnchor="middle" fontSize="11" fill="currentColor">
                    83
                  </text>
                </svg>
              </div>
            </div>

            {/* Top Vulnerabilities */}
            <div className="rounded-md border border-foreground/10 bg-background/60 p-4">
              <div className="text-sm text-foreground/70 mb-2">Top Risks</div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center justify-between">
                  <span>Injection (A03)</span>
                  <span className="rounded px-2 py-0.5 text-xs" style={{ color: "var(--sp-primary)" }}>
                    High
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Insecure Design (A04)</span>
                  <span className="rounded px-2 py-0.5 text-xs text-foreground/70">Med</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Security Misconfig (A05)</span>
                  <span className="rounded px-2 py-0.5 text-xs text-foreground/70">Med</span>
                </li>
              </ul>
            </div>

            {/* Route Map (SVG) */}
            <div className="rounded-md border border-foreground/10 bg-background/60 p-4">
              <div className="text-sm text-foreground/70 mb-2">Route Map</div>
              <svg viewBox="0 0 220 120" className="w-full h-32" aria-label="Explored routes map">
                <g stroke="var(--sp-secondary)" strokeOpacity="0.6">
                  <line x1="30" y1="60" x2="110" y2="30" />
                  <line x1="110" y1="30" x2="190" y2="50" />
                  <line x1="110" y1="30" x2="110" y2="90" />
                  <line x1="110" y1="90" x2="180" y2="95" />
                </g>
                <g fill="var(--sp-primary)">
                  <circle cx="30" cy="60" r="4" />
                  <circle cx="110" cy="30" r="4" />
                  <circle cx="190" cy="50" r="4" />
                  <circle cx="110" cy="90" r="4" />
                  <circle cx="180" cy="95" r="4" />
                </g>
              </svg>
              <div className="mt-2 text-xs text-foreground/60">5 routes explored</div>
            </div>
          </div>

          {/* Trend spans full width */}
          <div className="mt-4 rounded-md border border-foreground/10 bg-background/60 p-4">
            <div className="text-sm text-foreground/70 mb-2">Safety Score Trend</div>
            <div className="h-36">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trend}>
                  <defs>
                    <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--sp-secondary)" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="var(--sp-secondary)" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="t" stroke="currentColor" opacity={0.3} />
                  <YAxis stroke="currentColor" opacity={0.3} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{ background: "rgba(15,23,42,0.85)", border: "1px solid rgba(255,255,255,0.08)" }}
                  />
                  <Area dataKey="s" stroke="var(--sp-secondary)" fill="url(#area)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
