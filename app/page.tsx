"use client"

import { Hero } from "@/components/sentinel/hero"
import { Features } from "@/components/sentinel/features"
import { DashboardPreview } from "@/components/sentinel/dashboard-preview"
import { Pricing } from "@/components/sentinel/pricing"
import { HowItWorks } from "@/components/sentinel/how-it-works"
import { Testimonials } from "@/components/sentinel/testimonials"
import { SiteFooter } from "@/components/sentinel/site-footer"
import { ResultsDashboard } from "@/components/sentinel/results-dashboard"

export default function HomePage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <Hero />
      <Features />
      <DashboardPreview />
      <Pricing />
      <HowItWorks />
      <ResultsDashboard />
      <Testimonials />
      <SiteFooter />
    </main>
  )
}
