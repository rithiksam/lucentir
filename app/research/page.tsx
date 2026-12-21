import type { Metadata } from "next"
import Link from "next/link"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Chevron, Container } from "@/components/ui"
import { posts } from "@/lib/content"

export const metadata: Metadata = {
  title: "Research",
  description: "What Lucentir's instruments found when we pointed them at real models.",
}

export default function ResearchIndex() {
  return (
    <>
      <SiteHeader />
      <main>
        <Container className="pt-10 sm:pt-14">
          <p className="text-[15px] text-muted">Research</p>
          <h1 className="mt-2 text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.16] tracking-[-0.02em]">
            What the instruments found.
          </h1>
          <div className="rule mt-7" />
          <ul>
            {posts.map((post) => (
              <li key={post.slug} className="border-b border-line">
                <Link
                  href={`/research/${post.slug}`}
                  className="group grid gap-2 py-6 md:grid-cols-[12rem_1fr_auto] md:items-baseline md:gap-8"
                >
                  <span className="text-[15px] text-muted">
                    {post.category}, {post.date}
                  </span>
                  <span>
                    <span className="block text-[20px] leading-snug tracking-[-0.01em] group-hover:underline group-hover:decoration-[#555] group-hover:underline-offset-4">
                      {post.title}
                    </span>
                    <span className="mt-1 block max-w-[64ch] text-[15px] text-muted">{post.summary}</span>
                  </span>
                  <span className="hidden items-center gap-1 text-[15px] text-muted group-hover:text-fg md:flex">
                    Read post
                    <Chevron />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </main>
      <SiteFooter />
    </>
  )
}
