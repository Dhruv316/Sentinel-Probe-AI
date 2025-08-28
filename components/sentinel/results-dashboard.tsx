"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from "recharts"

export function ResultsDashboard() {
  const [showPR, setShowPR] = useState(false)
  const trend = useMemo(
    () => [
      { t: "W-1", s: 62 },
      { t: "W-2", s: 71 },
      { t: "W-3", s: 78 },
      { t: "W-4", s: 84 },
    ],
    [],
  )

  const download = (filename: string, content: string, type = "text/plain") => {
    const blob = new Blob([content], { type })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <section id="results" aria-label="Results Dashboard" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <h2 className="text-balance text-3xl font-semibold md:text-4xl">Results Dashboard</h2>
      <p className="mt-3 max-w-2xl text-foreground/70">
        Review your scan outputs, track safety score, and apply the generated fix plan.
      </p>

      {/* Outputs */}
      <div className="mt-6 flex flex-wrap gap-3">
        <Button
          onClick={() => download("report.pdf", "Sample report content (PDF placeholder)", "application/pdf")}
          className="shadow-[0_0_18px_rgba(0,246,255,0.25)] text-black"
          style={{ backgroundColor: "var(--sp-primary)" }}
          aria-label="Download PDF report"
        >
          Download report.pdf
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            download(
              "evidence.json",
              JSON.stringify({ findings: [{ id: "A03", severity: "high" }] }, null, 2),
              "application/json",
            )
          }
          className="border-[color:var(--sp-primary)]/40"
          aria-label="Download evidence JSON"
        >
          Download evidence.json
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            download("fixes.md", `# Fix Plan\n\n- Sanitize inputs (A03)\n- Enforce MFA (A07)\n- Harden headers`)
          }
          className="border-[color:var(--sp-primary)]/40"
          aria-label="Download fixes markdown"
        >
          Download fixes.md
        </Button>
      </div>

      {/* Cards */}
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {/* Safety trend */}
        <div className="rounded-xl border border-foreground/10 bg-foreground/[0.04] p-4 backdrop-blur-sm">
          <div className="text-sm text-foreground/70 mb-2">Safety Score Trend</div>
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trend}>
                <XAxis dataKey="t" stroke="currentColor" opacity={0.3} />
                <YAxis domain={[0, 100]} stroke="currentColor" opacity={0.3} />
                <Tooltip
                  contentStyle={{ background: "rgba(15,23,42,0.85)", border: "1px solid rgba(255,255,255,0.08)" }}
                />
                <Line dataKey="s" stroke="var(--sp-secondary)" strokeWidth={2} dot />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Risks */}
        <div className="rounded-xl border border-foreground/10 bg-foreground/[0.04] p-4 backdrop-blur-sm">
          <div className="text-sm text-foreground/70 mb-2">Top Risks (Prioritized)</div>
          <ol className="space-y-2 text-sm">
            <li className="flex items-center justify-between">
              <span>Injection (A03)</span>
              <span className="rounded px-2 py-0.5 text-xs" style={{ color: "var(--sp-primary)" }}>
                High
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span>Broken Authentication (A07)</span>
              <span className="rounded px-2 py-0.5 text-xs text-foreground/70">Med</span>
            </li>
            <li className="flex items-center justify-between">
              <span>Security Misconfiguration (A05)</span>
              <span className="rounded px-2 py-0.5 text-xs text-foreground/70">Med</span>
            </li>
          </ol>
          <Button
            className="mt-4 w-full text-black shadow-[0_0_18px_rgba(0,246,255,0.25)] hover:brightness-110"
            style={{ backgroundColor: "var(--sp-primary)" }}
          >
            View Detailed Findings
          </Button>
        </div>

        {/* Route map */}
        <div className="rounded-xl border border-foreground/10 bg-foreground/[0.04] p-4 backdrop-blur-sm">
          <div className="text-sm text-foreground/70 mb-2">Route Map</div>
          <svg viewBox="0 0 240 140" className="w-full h-36" aria-label="Route graph">
            <g stroke="var(--sp-secondary)" strokeOpacity="0.6">
              <line x1="40" y1="70" x2="110" y2="30" />
              <line x1="110" y1="30" x2="190" y2="50" />
              <line x1="110" y1="30" x2="110" y2="110" />
              <line x1="110" y1="110" x2="185" y2="110" />
              <line x1="40" y1="70" x2="110" y2="110" />
            </g>
            <g fill="var(--sp-primary)">
              <circle cx="40" cy="70" r="4" />
              <circle cx="110" cy="30" r="4" />
              <circle cx="190" cy="50" r="4" />
              <circle cx="110" cy="110" r="4" />
              <circle cx="185" cy="110" r="4" />
            </g>
          </svg>
          <div className="mt-2 text-xs text-foreground/60">7 routes explored, 3 inputs fuzzed</div>
        </div>
      </div>

      {/* Apply Fix Plan */}
      <div className="mt-8 rounded-2xl border border-foreground/10 bg-foreground/[0.05] p-6 backdrop-blur-md">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-lg font-semibold">Apply Fix Plan</h3>
            <p className="text-sm text-foreground/70">
              Generate a Pull Request with recommended fixes for your repository.
            </p>
          </div>
          <Button
            onClick={() => setShowPR((s) => !s)}
            className="text-black shadow-[0_0_22px_rgba(0,246,255,0.35)] hover:brightness-110"
            style={{ backgroundColor: "var(--sp-primary)" }}
          >
            {showPR ? "Hide PR Preview" : "Generate PR Mockup"}
          </Button>
        </div>

        {showPR && (
          <div className="mt-4 rounded-xl border border-foreground/10 bg-background/60 p-4">
            <div className="mb-2 text-sm text-foreground/70">PR: fix/security-hardening • target: main</div>
            <ul className="mb-3 text-sm text-foreground/85">
              <li>+ middleware/security.ts</li>
              <li>~ lib/validators/input.ts</li>
              <li>~ next.config.mjs</li>
            </ul>
            <pre className="overflow-auto rounded-md border border-foreground/10 bg-foreground/[0.03] p-3 text-xs leading-relaxed">
              {`diff --git a/lib/validators/input.ts b/lib/validators/input.ts
- sanitize(input: string) { return input }
+ sanitize(input: string) { return input.replace(/[<>]/g, '') }`}
            </pre>
          </div>
        )}
      </div>
    </section>
  )
}
