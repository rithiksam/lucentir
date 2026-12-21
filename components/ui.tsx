import Link from "next/link"
import type { ComponentProps, ReactNode } from "react"

export function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={`h-3.5 w-3.5 shrink-0 ${className}`}>
      <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

/** The Lucentir mark: an L whose base is a row of dots, the last one a failure. */
export function Mark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M3 3h3.4v14.6H12V21H3z" fill="currentColor" />
      <rect x="14.2" y="17.6" width="3.4" height="3.4" fill="currentColor" />
      <rect x="19.6" y="17.6" width="3.4" height="3.4" fill="var(--color-signal)" />
    </svg>
  )
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-fg" aria-label="Lucentir home">
      <Mark className="h-[22px] w-[22px]" />
      <span className="text-[17px] font-medium tracking-[-0.01em]">Lucentir</span>
    </Link>
  )
}

type Variant = "primary" | "secondary" | "outline"

const variants: Record<Variant, string> = {
  primary: "bg-fg text-ink hover:bg-[#e6e6e6]",
  secondary: "bg-control text-fg hover:bg-control-hover",
  outline: "border border-[#333] text-muted hover:border-[#555] hover:text-fg",
}

type ButtonProps = {
  href: string
  variant?: Variant
  chevron?: boolean
  children: ReactNode
  className?: string
} & Omit<ComponentProps<"a">, "href">

export function Button({ href, variant = "secondary", chevron = false, children, className = "", ...rest }: ButtonProps) {
  const cls = `inline-flex h-9 items-center gap-1.5 px-3 text-[15px] leading-none transition-colors ${variants[variant]} ${className}`
  const inner = (
    <>
      {children}
      {chevron && <Chevron />}
    </>
  )
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={cls} {...rest}>
        {inner}
      </Link>
    )
  }
  return (
    <a href={href} className={cls} {...rest}>
      {inner}
    </a>
  )
}

/** Small marker + label above a section headline, with an optional action on the right. */
export function SectionHead({
  label,
  title,
  action,
  id,
}: {
  label: string
  title: string
  action?: ReactNode
  id?: string
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 pb-4">
      <div>
        <p className="flex items-center gap-2 text-[14px] text-muted">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-signal" />
          {label}
        </p>
        <h2 id={id} className="mt-1.5 text-[clamp(1.6rem,2.6vw,2rem)] leading-[1.2] tracking-[-0.015em]">
          {title}
        </h2>
      </div>
      {action}
    </div>
  )
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1440px] px-4 sm:px-5 ${className}`}>{children}</div>
}
