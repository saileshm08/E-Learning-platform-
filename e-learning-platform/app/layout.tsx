import "./globals.css"
import Link from "next/link"
import Image from "next/image"
import { Inter, Newsreader, IBM_Plex_Mono } from "next/font/google"
import { MainNav } from "@/components/main-nav"
import type React from "react"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata = {
  title: "Folio — E-Learning Platform",
  description: "A calm, distraction-free e-paper learning platform for focused study.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${newsreader.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans antialiased">
        <MainNav />
        <main className="flex-1">{children}</main>
        <footer className="mt-10 border-t border-border bg-background/80">
          <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div>
                <Link
                  href="/"
                  aria-label="Folio E-Learning home"
                  className="inline-flex items-center"
                >
                  <Image
                    src="/folio-logo.png"
                    alt="Folio"
                    width={1224}
                    height={416}
                    className="h-6 w-auto select-none"
                  />
                </Link>
                <p className="mt-2 text-xs text-muted-foreground">
                  Quiet, self-paced courses designed for comfortable reading.
                </p>
              </div>
              <nav
                aria-label="Footer navigation"
                className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono uppercase tracking-[0.12em] text-muted-foreground"
              >
                <Link href="/" className="hover:text-foreground transition-colors">
                  Courses
                </Link>
                <Link href="/dashboard" className="hover:text-foreground transition-colors">
                  Dashboard
                </Link>
                <Link href="/login" className="hover:text-foreground transition-colors">
                  Log in
                </Link>
                <Link href="/signup" className="hover:text-foreground transition-colors">
                  Sign up
                </Link>
              </nav>
            </div>
            <div className="mt-5 pt-4 border-t border-border/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[11px] font-mono text-muted-foreground">
              <span>© 2026 Folio E-Learning Platform. All rights reserved.</span>
              <span>E-Paper Edition · Vol. 01</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
