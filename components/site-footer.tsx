import Link from "next/link"
import { DotField } from "@/components/dot-field"
import { Container, Logo } from "@/components/ui"
import { CONTACT_EMAIL, mailto, posts, products } from "@/lib/content"

const columns = [
  {
    title: "Products",
    links: products.map((p) => ({ href: `/#${p.slug}`, label: p.name })),
  },
  {
    title: "Research",
    links: [
      { href: "/research", label: "All research" },
      ...posts.slice(0, 3).map((p) => ({ href: `/research/${p.slug}`, label: p.short })),
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/#services", label: "Services" },
      { href: mailto(), label: "Contact" },
      { href: mailto("Lucentir early access"), label: "Request access" },
    ],
  },
  {
    title: "Legal",
    links: [{ href: "/privacy", label: "Privacy" }],
  },
]

export function SiteFooter() {
  return (
    <footer className="mt-24">
      <div className="relative h-[220px] sm:h-[260px]">
        <DotField variant="terrain" className="absolute inset-0 h-full w-full" />
      </div>
      <Container>
        <div className="rule rule-signal" />
        <div className="grid gap-12 py-8 md:grid-cols-[1.2fr_2fr]">
          <div>
            <Logo />
            <p className="mt-3 max-w-[30ch] text-[15px] text-muted">
              We build instruments that show where AI systems fail.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="text-[15px] text-fg">{col.title}</p>
                <ul className="mt-2 space-y-1.5">
                  {col.links.map((l) => (
                    <li key={l.href + l.label}>
                      {l.href.startsWith("mailto:") ? (
                        <a href={l.href} className="text-[15px] text-muted transition-colors hover:text-fg">
                          {l.label}
                        </a>
                      ) : (
                        <Link href={l.href} className="text-[15px] text-muted transition-colors hover:text-fg">
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="rule rule-signal" />
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-6 text-[14px] text-muted">
          <span className="text-fg">© 2026 Lucentir LLC</span>
          <Link href="/privacy" className="transition-colors hover:text-fg">
            Privacy
          </Link>
          <a href={mailto()} className="transition-colors hover:text-fg">
            {CONTACT_EMAIL}
          </a>
        </div>
      </Container>
    </footer>
  )
}
