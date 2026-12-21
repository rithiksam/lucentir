import Link from "next/link"
import { Button, Container, Logo } from "@/components/ui"
import { mailto } from "@/lib/content"

const links = [
  { href: "/#products", label: "Products" },
  { href: "/research", label: "Research" },
  { href: "/#services", label: "Services" },
]

export function SiteHeader() {
  return (
    <header className="relative z-20">
      <Container className="flex h-14 items-center justify-between gap-6">
        <div className="flex items-center gap-10">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="text-[15px] text-muted transition-colors hover:text-fg">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <Button href={mailto()} variant="secondary" className="hidden sm:inline-flex">
            Contact
          </Button>
          <Button href={mailto("Lucentir early access")} variant="primary">
            Request access
          </Button>
        </div>
      </Container>
    </header>
  )
}
