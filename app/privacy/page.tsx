import type { Metadata } from "next"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Container } from "@/components/ui"
import { CONTACT_EMAIL, mailto } from "@/lib/content"

export const metadata: Metadata = {
  title: "Privacy",
  description: "What lucentir.com collects and what Lucentir does with it.",
}

export default function Privacy() {
  return (
    <>
      <SiteHeader />
      <main>
        <Container className="pt-10 sm:pt-14">
          <p className="text-[15px] text-muted">Legal</p>
          <h1 className="mt-2 text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.16] tracking-[-0.02em]">Privacy</h1>
          <div className="rule mt-7" />
          <div className="max-w-[68ch] space-y-5 pt-8 text-[16px] leading-[1.7] text-[#d4d4d4]">
            <p>
              This page covers lucentir.com, run by Lucentir LLC. It does not cover the products, which will have their
              own terms when they open.
            </p>
            <h2 className="pt-4 text-[20px] text-fg">What the site collects</h2>
            <p>
              The site has no accounts, no forms and no advertising cookies. We count visits with Vercel Web Analytics,
              which records pages viewed, the referring site, and the browser, country and device type in aggregate.
              It does not use cookies and does not identify you.
            </p>
            <h2 className="pt-4 text-[20px] text-fg">When you email us</h2>
            <p>
              If you write to {CONTACT_EMAIL}, we keep your message and address so we can reply and follow up. We do not
              sell them or add you to a mailing list. Ask and we will delete them.
            </p>
            <h2 className="pt-4 text-[20px] text-fg">Questions</h2>
            <p>
              Email{" "}
              <a href={mailto("Privacy")} className="text-fg underline decoration-[#555] underline-offset-4">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
            <p className="text-[15px] text-muted">Last updated December 2026.</p>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  )
}
