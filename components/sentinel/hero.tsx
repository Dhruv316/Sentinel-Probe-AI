"use client"

import { Button } from "@/components/ui/button"
import { PlayCircle, Shield } from "lucide-react"
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

export function Hero() {
  return (
    <section aria-label="Hero" className="relative overflow-hidden">
      {/* Background: deep navy → black with subtle cyan radial accent */}
      <div className="absolute inset-0 bg-[radial-gradient(1000px_500px_at_70%_-10%,_rgba(0,246,255,0.08),_transparent_60%),linear-gradient(to_bottom,_#0a0f1a,_#070b12_45%,_#000_100%)]" />
      {/* Subtle cyber grid */}
      <div className="pointer-events-none absolute inset-0 opacity-15 [background:linear-gradient(var(--foreground)_1px,transparent_1px),linear-gradient(90deg,var(--foreground)_1px,transparent_1px)] [background-size:40px_40px]" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-6 py-20 text-center md:py-28">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/5 px-3 py-1 text-xs text-foreground/80 backdrop-blur">
          <Shield className="h-3.5 w-3.5" style={{ color: "var(--sp-primary)" }} />
          <span className="tracking-wide">SentinelProbe AI</span>
        </div>

        <h1 className="text-balance text-4xl font-semibold leading-tight md:text-5xl">
          Is Your Web App Really Secure?
        </h1>
        <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-foreground/70 md:text-lg">
          SentinelProbe AI scans your web app (with proof of authorization), auto-explores routes, tests OWASP Top 10
          issues safely in a sandbox, and delivers a safety score with a prioritized fix plan.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <Button
            asChild
            className="group h-11 rounded-md px-5 text-black shadow-[0_0_24px_rgba(0,246,255,0.35)] hover:brightness-110"
            style={{ backgroundColor: "var(--sp-primary)" }}
          >
            <a href="#pricing">Start Free Scan</a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-11 border-foreground/20 bg-transparent px-5 text-foreground hover:bg-foreground/[0.06]"
          >
            <a href="#how-it-works">
              <span className="inline-flex items-center">
                <PlayCircle className="mr-2 h-5 w-5" style={{ color: "var(--sp-primary)" }} />
                See How It Works
              </span>
            </a>
          </Button>
        </div>

        {/* Hero visual: inline mock UI (no placeholder images) */}
        <div className="mt-12 w-full">
          <div className="mx-auto max-w-4xl rounded-xl border border-foreground/10 bg-foreground/5 p-4 backdrop-blur-md shadow-[0_0_40px_rgba(0,194,168,0.18)]">
            <div className="grid gap-4 rounded-lg border border-foreground/10 bg-background/60 p-4 md:grid-cols-3">
              {/* Safety Gauge (SVG) */}
              <div className="rounded-md border border-foreground/10 bg-foreground/[0.04] p-4">
                <div className="text-sm text-foreground/70 mb-2">Safety Score</div>
                <div className="flex items-center justify-center">
                  <svg width="160" height="90" viewBox="0 0 160 90" aria-label="Safety score gauge">
                    <defs>
                      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="var(--sp-secondary)" />
                        <stop offset="100%" stopColor="var(--sp-primary)" />
                      </linearGradient>
                    </defs>
                    <path d="M10 80 A70 70 0 0 1 150 80" fill="none" stroke="url(#g)" strokeWidth="10" opacity="0.35" />
                    {/* needle */}
                    <line x1="80" y1="80" x2="125" y2="60" stroke="var(--sp-primary)" strokeWidth="3" />
                    <circle cx="80" cy="80" r="4" fill="var(--sp-primary)" />
                    <text x="80" y="86" textAnchor="middle" fontSize="10" fill="currentColor">
                      82
                    </text>
                  </svg>
                </div>
              </div>
              {/* Top Risks list */}
              <div className="rounded-md border border-foreground/10 bg-foreground/[0.04] p-4">
                <div className="text-sm text-foreground/70 mb-2">Top Risks</div>
                <ol className="space-y-2 text-sm">
                  <li className="flex items-center justify-between">
                    <span>Injection (A03)</span>
                    <span className="rounded px-2 py-0.5 text-xs" style={{ color: "var(--sp-primary)" }}>
                      High
                    </span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Broken Auth (A07)</span>
                    <span className="rounded px-2 py-0.5 text-xs text-foreground/70">Med</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Security Misconfig (A05)</span>
                    <span className="rounded px-2 py-0.5 text-xs text-foreground/70">Med</span>
                  </li>
                </ol>
              </div>
              {/* Trend mini chart */}
              <div className="rounded-md border border-foreground/10 bg-foreground/[0.04] p-4">
                <div className="text-sm text-foreground/70 mb-2">Score Trend</div>
                <div className="h-24">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={[
                        { t: "D1", s: 68 },
                        { t: "D2", s: 72 },
                        { t: "D3", s: 76 },
                        { t: "D4", s: 80 },
                        { t: "D5", s: 82 },
                      ]}
                    >
                      <XAxis dataKey="t" hide />
                      <YAxis domain={[0, 100]} hide />
                      <Tooltip
                        contentStyle={{ background: "rgba(15,23,42,0.85)", border: "1px solid rgba(255,255,255,0.08)" }}
                      />
                      <Line type="monotone" dataKey="s" stroke="var(--sp-secondary)" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
