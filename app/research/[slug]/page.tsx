import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Button, Container } from "@/components/ui"
import { getPost, mailto, posts, type Block } from "@/lib/content"

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return {}
  return { title: post.title, description: post.summary }
}

export default async function PostPage({ params }: Params) {
  const post = getPost((await params).slug)
  if (!post) notFound()

  return (
    <>
      <SiteHeader />
      <main>
        <Container className="pt-10 sm:pt-14">
          <p className="flex items-center gap-3 text-[15px] text-muted">
            {post.category}
            <span aria-hidden="true" className="h-4 w-px bg-[#333]" />
            {post.date}
          </p>
          <h1 className="mt-2 max-w-[24ch] text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.16] tracking-[-0.02em]">
            {post.title}
          </h1>
          <div className="rule mt-7" />
          <article className="max-w-[68ch] pt-8">
            <p className="text-[clamp(1.1rem,1.4vw,1.25rem)] leading-[1.6]">{post.summary}</p>
            <div className="mt-8 space-y-5 text-[16px] leading-[1.7] text-[#d4d4d4]">
              {post.body.map((block, i) => (
                <BlockView key={i} block={block} />
              ))}
            </div>
          </article>
          <div className="rule mt-14" />
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
            <p className="text-[15px] text-muted">Want this run on your own model?</p>
            <Button href={mailto(`Fracture: ${post.title}`)} variant="secondary" chevron>
              Contact us
            </Button>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  )
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>
    case "h":
      return <h2 className="pt-4 text-[20px] leading-snug tracking-[-0.01em] text-fg">{block.text}</h2>
    case "note":
      return <p className="border-l border-signal pl-4 text-[15px] text-muted">{block.text}</p>
    case "table":
      return (
        <div className="overflow-x-auto py-2">
          <table className="w-full border-collapse text-left text-[15px]">
            <thead>
              <tr className="border-b border-line text-muted">
                {block.head.map((h, i) => (
                  <th key={i} scope="col" className={`py-2.5 pr-6 font-normal ${i ? "text-right" : ""}`}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-b border-line">
                  {row.map((cell, c) => (
                    <td
                      key={c}
                      className={`py-2.5 pr-6 ${c ? "text-right text-fg tabular-nums" : "text-[#d4d4d4]"}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
  }
}
