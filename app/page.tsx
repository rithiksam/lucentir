import Link from "next/link"
import { DotField } from "@/components/dot-field"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Button, Chevron, Container, SectionHead } from "@/components/ui"
import { mailto, posts, productCta, products, services, subjects, type Product } from "@/lib/content"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Products />
        <Research />
        <Services />
      </main>
      <SiteFooter />
    </>
  )
}

function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <Container className="pt-10 sm:pt-14">
        <p className="text-[15px] text-muted">Applied AI research</p>
        <h1
          id="hero-title"
          className="mt-2 text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.16] tracking-[-0.02em]"
        >
          See where AI breaks,
          <br />
          before your users do.
        </h1>
      </Container>

      <div className="relative mt-7">
        <DotField
          variant="horizon"
          animate
          className="pointer-events-none absolute inset-x-0 top-0 h-[clamp(440px,44vw,620px)] w-full"
        />
        <Container className="relative">
          <div className="rule" />
          <div className="h-[clamp(190px,19vw,250px)]" />
          <div className="rule" />
          <div className="flex flex-col gap-8 pt-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-[clamp(1.05rem,1.45vw,1.3rem)] leading-[1.8]">
                <span className="plate">Lucentir builds tools that stress-test AI systems.</span>
                <br />
                <span className="plate">Vision models, agents, and the apps built with them.</span>
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button href="#products" variant="primary" chevron>
                  See our work
                </Button>
                <Button href="#services" variant="secondary">
                  Work with us
                </Button>
              </div>
            </div>
            <Link
              href={`/research/${posts[0].slug}`}
              className="group inline-flex self-start border border-line bg-ink text-[15px] transition-colors hover:border-[#444]"
            >
              <span className="flex items-center gap-2.5 px-2 py-1.5">
                <span className="bg-signal px-1.5 py-0.5 text-[11px] font-medium leading-none tracking-wide text-fg">
                  NEW
                </span>
                Research
              </span>
              <span className="flex items-center gap-1 border-l border-line px-2.5 text-muted group-hover:text-fg">
                {posts[0].title}
                <Chevron />
              </span>
            </Link>
          </div>
        </Container>
      </div>

      <Container className="mt-20">
        {/* Each cell draws its own left border; the leftmost ones sit outside the clip. */}
        <div className="overflow-hidden">
          <ul aria-label="What we test" className="-ml-px grid grid-cols-2 gap-y-4 sm:grid-cols-3 lg:grid-cols-6">
            {subjects.map((s) => (
              <li
                key={s}
                className="flex min-h-14 items-center justify-center border-l border-line px-3 text-center text-[15px] font-medium text-subtle"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}

function Products() {
  const [lead, ...rest] = products
  return (
    <section aria-labelledby="products-title" className="scroll-mt-6 pt-28" id="products">
      <Container>
        <SectionHead
          id="products-title"
          label="Products"
          title="Instruments for AI that has to work."
          action={
            <Button href={mailto("Lucentir early access")} variant="outline" chevron>
              Request access
            </Button>
          }
        />
        <div className="grid gap-px border-t border-line bg-ink md:grid-cols-2">
          <ProductCard product={lead} wide />
          {rest.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </Container>
    </section>
  )
}

function ProductCard({ product, wide = false }: { product: Product; wide?: boolean }) {
  const cta = productCta(product)
  return (
    <article
      id={product.slug}
      className={`relative scroll-mt-6 overflow-hidden bg-panel ${wide ? "md:col-span-2 md:min-h-[280px]" : "md:min-h-[300px]"}`}
    >
      <DotField variant={product.art} className="art-fade pointer-events-none absolute inset-0 h-full w-full" />
      <div className="relative flex h-full min-h-[300px] flex-col p-6">
        <p className="flex items-center gap-3 text-[15px] text-muted">
          Product
          <span aria-hidden="true" className="h-4 w-px bg-[#333]" />
          {product.status}
        </p>
        <h3 className="mt-5 text-[22px] leading-tight tracking-[-0.01em]">{product.name}</h3>
        <p className={`mt-2 text-[15px] text-muted ${wide ? "max-w-[46ch]" : "max-w-[40ch]"}`}>{product.summary}</p>
        <div className="mt-auto pt-8">
          <Button href={cta.href} variant="secondary" chevron>
            {cta.label}
          </Button>
        </div>
      </div>
    </article>
  )
}

function Research() {
  return (
    <section aria-labelledby="research-title" className="pt-28">
      <Container>
        <SectionHead
          id="research-title"
          label="Latest research"
          title="What the instruments found."
          action={
            <Button href="/research" variant="outline" chevron>
              All research
            </Button>
          }
        />
        <div className="grid gap-px border-t border-line bg-ink md:grid-cols-2">
          {posts.map((post) => (
            <article key={post.slug} className="flex min-h-[230px] flex-col bg-panel p-6">
              <p className="flex items-center gap-3 text-[15px] text-muted">
                {post.category}
                <span aria-hidden="true" className="h-4 w-px bg-[#333]" />
                {post.date}
              </p>
              <h3 className="mt-5 max-w-[34ch] text-[20px] leading-snug tracking-[-0.01em]">{post.title}</h3>
              <p className="mt-2 max-w-[56ch] text-[15px] text-muted">{post.summary}</p>
              <div className="mt-auto pt-8">
                <Button href={`/research/${post.slug}`} variant="secondary" chevron>
                  Read post
                </Button>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-[3px] h-4 w-4 shrink-0">
      <rect x="0.5" y="0.5" width="15" height="15" fill="#1c1c1c" stroke="#555" />
      <path d="M4 8.2 6.8 11 12 5.2" fill="none" stroke="#fff" strokeWidth="1.5" />
    </svg>
  )
}

function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-6 pt-28">
      <Container>
        <div className="rule" />
        <div className="grid gap-10 pt-6 md:grid-cols-2">
          <div>
            <h2 id="services-title" className="text-[clamp(1.3rem,1.8vw,1.55rem)] leading-snug tracking-[-0.01em]">
              Bring us a model you need to trust.
            </h2>
            <div className="mt-4">
              <Button href={mailto("Working with Lucentir")} variant="secondary" chevron>
                Contact us
              </Button>
            </div>
          </div>
          <div>
            <p className="text-[15px] text-muted">For teams that need more than the tools:</p>
            <ul className="mt-3 space-y-2.5">
              {services.map((s) => (
                <li key={s} className="flex gap-3 text-[15px]">
                  <Check />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}
