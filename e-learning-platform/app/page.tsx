import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { CourseList } from "@/components/course-list"
import { courses, courseDomains } from "@/lib/courses"

export default function Home() {
  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Editorial E-Paper Masthead */}
      <section className="pb-6 sm:pb-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-muted-foreground mb-3">
          <span>Issue 01 · Self-Paced Curriculum</span>
          <span>Open Catalogue</span>
        </div>

        <div className="epaper-double-rule mb-5 sm:mb-6" aria-hidden="true" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-9">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.08] tracking-[-0.02em] text-foreground text-balance">
              Focused courses, laid out like quiet ink on paper.
            </h1>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
              A calm, distraction-free library covering modern web engineering, data
              science, mobile apps, cloud architecture, and security—read, watch, and
              assess at your own pace.
            </p>
            <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-2.5">
              <a
                href="#catalogue"
                className="inline-flex items-center justify-center gap-2 border border-foreground bg-foreground text-background px-5 py-2.5 text-xs font-mono uppercase tracking-[0.12em] hover:bg-transparent hover:text-foreground transition-colors"
              >
                Browse Catalogue
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/signup"
                className="inline-flex items-center justify-center border border-border bg-card text-foreground px-5 py-2.5 text-xs font-mono uppercase tracking-[0.12em] hover:border-foreground transition-colors"
              >
                Create Free Account
              </Link>
            </div>
          </div>

          <dl className="lg:col-span-3 grid grid-cols-3 lg:grid-cols-1 gap-3 sm:gap-4 border-t lg:border-t-0 lg:border-l border-border pt-4 lg:pt-0 lg:pl-6">
            <div>
              <dt className="text-[10px] font-mono uppercase tracking-[0.14em] text-muted-foreground">
                Courses
              </dt>
              <dd className="font-serif text-2xl sm:text-3xl text-foreground tabular-nums mt-0.5">
                {String(courses.length).padStart(2, "0")}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-mono uppercase tracking-[0.14em] text-muted-foreground">
                Disciplines
              </dt>
              <dd className="font-serif text-2xl sm:text-3xl text-foreground tabular-nums mt-0.5">
                {String(courseDomains.length).padStart(2, "0")}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-mono uppercase tracking-[0.14em] text-muted-foreground">
                Format
              </dt>
              <dd className="font-serif text-xl sm:text-2xl text-foreground mt-0.5">
                Video &amp; Quiz
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Course Catalogue */}
      <section id="catalogue" className="pt-6 sm:pt-8 border-t border-border scroll-mt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-muted-foreground">
              Index
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-tight text-foreground mt-1">
              Available Courses
            </h2>
          </div>
          <p className="text-xs font-mono text-muted-foreground">
            Filter by title or discipline below
          </p>
        </div>

        <CourseList />
      </section>
    </div>
  )
}
