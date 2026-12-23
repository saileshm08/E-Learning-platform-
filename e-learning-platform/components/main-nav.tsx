"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Courses" },
  { href: "/dashboard", label: "Dashboard" },
]

export function MainNav() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/" || pathname.startsWith("/course")
    }
    return pathname.startsWith(href)
  }

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-[2px] border-b border-border">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Brand + Primary Nav */}
          <div className="flex items-center gap-8">
            <Link
              href="/"
              className="flex items-center gap-3 text-foreground group"
              aria-label="Folio E-Learning home"
            >
              <Image
                src="/folio-logo.png"
                alt="Folio"
                width={1224}
                height={416}
                priority
                className="h-7 sm:h-8 w-auto select-none"
              />
              <span className="hidden sm:inline-block h-4 w-px bg-border" aria-hidden="true" />
              <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-[0.16em] text-muted-foreground">
                E-Learning
              </span>
            </Link>

            <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => {
                const active = isActive(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "text-xs font-mono uppercase tracking-[0.12em] py-1 border-b transition-colors",
                      active
                        ? "border-foreground text-foreground"
                        : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
                    )}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* Desktop Auth Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/login"
              className={cn(
                "text-xs font-mono uppercase tracking-[0.12em] py-1 border-b transition-colors",
                pathname === "/login"
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className={cn(
                "inline-flex items-center justify-center border border-foreground px-4 py-2 text-xs font-mono uppercase tracking-[0.12em] transition-colors",
                pathname === "/signup"
                  ? "bg-transparent text-foreground"
                  : "bg-foreground text-background hover:bg-transparent hover:text-foreground"
              )}
            >
              Sign up
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center p-2 -mr-2 text-foreground border border-transparent hover:border-border rounded-sm transition-colors"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5 stroke-[1.5]" />
            ) : (
              <Menu className="h-5 w-5 stroke-[1.5]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-t border-border bg-card"
        >
          <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 py-3 flex flex-col">
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-border/70">
              {navLinks.map((link) => {
                const active = isActive(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "py-3 text-sm font-mono uppercase tracking-[0.12em] flex items-center justify-between transition-colors",
                      active ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <span>{link.label}</span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-foreground" aria-hidden="true" />}
                  </Link>
                )
              })}
            </nav>

            <div className="pt-4 mt-2 border-t border-border grid grid-cols-2 gap-3">
              <Link
                href="/login"
                className="inline-flex items-center justify-center border border-border bg-background px-4 py-2.5 text-xs font-mono uppercase tracking-[0.12em] text-foreground hover:border-foreground transition-colors"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center justify-center border border-foreground bg-foreground px-4 py-2.5 text-xs font-mono uppercase tracking-[0.12em] text-background hover:bg-foreground/90 transition-colors"
              >
                Sign up
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
