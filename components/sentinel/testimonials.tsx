"use client"

const testimonials = [
  {
    name: "Ava Patel",
    role: "Head of Security, FintechCo",
    quote:
      "SentinelProbe AI gave us a credible, prioritized fix plan without the usual false positives. Our execs love the clarity.",
  },
  {
    name: "Marcus Lee",
    role: "CTO, HealthStack",
    quote: "The sandbox verification is a game changer—evidence we can trust, audits we can pass.",
  },
]

export function Testimonials() {
  return (
    <section aria-label="Testimonials" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <h2 className="text-center text-3xl font-semibold md:text-4xl">Trusted by modern teams</h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-foreground/70">
        What security leaders say about SentinelProbe AI.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="rounded-xl border border-foreground/10 bg-foreground/[0.05] p-6 backdrop-blur-md hover:border-[color:var(--sp-accent)]/30 hover:shadow-[0_0_24px_rgba(138,77,255,0.2)]"
          >
            <blockquote className="text-pretty text-foreground/85">“{t.quote}”</blockquote>
            <figcaption className="mt-4 text-sm text-foreground/70">
              <span className="font-medium">{t.name}</span> — {t.role}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
