"use client"

import Link from "next/link"
import { Github, Twitter, Linkedin } from "lucide-react"

const links = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "#docs" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-foreground/10 bg-foreground/[0.03]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">
        <div className="text-sm text-foreground/70">© {new Date().getFullYear()} SentinelProbe AI</div>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-4">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="text-sm text-foreground/75 transition hover:[color:var(--sp-primary)]"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            aria-label="GitHub"
            href="#"
            className="rounded-md border border-foreground/10 p-2 text-foreground/70 transition hover:border-[color:var(--sp-primary)]/40 hover:[color:var(--sp-primary)]"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            aria-label="Twitter"
            href="#"
            className="rounded-md border border-foreground/10 p-2 text-foreground/70 transition hover:border-[color:var(--sp-primary)]/40 hover:[color:var(--sp-primary)]"
          >
            <Twitter className="h-5 w-5" />
          </a>
          <a
            aria-label="LinkedIn"
            href="#"
            className="rounded-md border border-foreground/10 p-2 text-foreground/70 transition hover:border-[color:var(--sp-primary)]/40 hover:[color:var(--sp-primary)]"
          >
            <Linkedin className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
