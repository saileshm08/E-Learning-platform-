import Link from "next/link"
import Image from "next/image"
import type React from "react"

interface AuthShellProps {
  editionLabel: string
  headline: string
  description: string
  highlights: { num: string; title: string; detail: string }[]
  children: React.ReactNode
}

export function AuthShell({
  editionLabel,
  headline,
  description,
  highlights,
  children,
}: AuthShellProps) {
  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Editorial Column */}
        <aside className="lg:col-span-5 lg:sticky lg:top-20">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <Link href="/" aria-label="Folio home" className="inline-flex items-center">
              <Image
                src="/folio-logo.png"
                alt="Folio"
                width={1224}
                height={416}
                className="h-7 w-auto select-none"
              />
            </Link>
            <span className="h-3.5 w-px bg-border" aria-hidden="true" />
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-muted-foreground">
              {editionLabel}
            </span>
          </div>

          <div className="epaper-double-rule mb-6" aria-hidden="true" />

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-normal leading-[1.12] tracking-[-0.015em] text-foreground text-balance">
            {headline}
          </h1>

          <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md">
            {description}
          </p>

          <ol className="mt-8 hidden sm:block divide-y divide-border/80 border-t border-b border-border/80">
            {highlights.map((item) => (
              <li key={item.num} className="py-4 flex items-baseline gap-4">
                <span className="text-[11px] font-mono text-muted-foreground tabular-nums shrink-0">
                  {item.num}
                </span>
                <div>
                  <p className="font-serif text-base text-foreground">{item.title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-6 text-[11px] font-mono text-muted-foreground">
            <Link href="/" className="hover:text-foreground underline underline-offset-4">
              Return to open catalogue
            </Link>
          </p>
        </aside>

        {/* Right Form Sheet */}
        <section className="lg:col-span-7 w-full">
          <div className="border border-border bg-card p-6 sm:p-8 rounded-sm max-w-xl lg:ml-auto">
            {children}
          </div>
        </section>
      </div>
    </div>
  )
}
