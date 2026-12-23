"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { courses, courseDomains } from "@/lib/courses"
import { cn } from "@/lib/utils"

export function CourseList() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDomain, setSelectedDomain] = useState<string>("All")

  const filteredCourses = courses.filter((course) => {
    const query = searchTerm.trim().toLowerCase()
    const matchesQuery =
      !query ||
      course.title.toLowerCase().includes(query) ||
      course.description.toLowerCase().includes(query) ||
      course.domain.toLowerCase().includes(query)
    const matchesDomain = selectedDomain === "All" || course.domain === selectedDomain
    return matchesQuery && matchesDomain
  })

  const resetFilters = () => {
    setSearchTerm("")
    setSelectedDomain("All")
  }

  return (
    <div className="space-y-5">
      {/* Search & Domain Filter Bar */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none stroke-[1.5]"
              aria-hidden="true"
            />
            <Input
              type="search"
              placeholder="Search courses or domains..."
              aria-label="Search courses or domains"
              className="pl-9 pr-9 h-10 bg-card border-border focus-visible:ring-1 focus-visible:ring-foreground focus-visible:ring-offset-0 rounded-sm text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-0.5"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <p className="text-xs font-mono text-muted-foreground tabular-nums">
            Showing {filteredCourses.length} of {courses.length} entries
          </p>
        </div>

        {/* Horizontally scrollable on narrow screens, wraps neatly on desktop */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible"
          role="tablist"
          aria-label="Filter courses by domain"
        >
          {["All", ...courseDomains].map((domain) => {
            const active = selectedDomain === domain
            return (
              <button
                key={domain}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDomain(domain)}
                className={cn(
                  "shrink-0 px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.1em] border rounded-sm transition-colors",
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-muted-foreground hover:border-foreground/60 hover:text-foreground"
                )}
              >
                {domain}
              </button>
            )
          })}
        </div>
      </div>

      {/* Course Index Grid */}
      {filteredCourses.length === 0 ? (
        <div className="border border-dashed border-border bg-card/60 p-10 sm:p-14 text-center rounded-sm">
          <p className="font-serif text-xl text-foreground">No matching courses found</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Try adjusting your search query or selecting a different discipline.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center justify-center border border-foreground px-4 py-2 text-xs font-mono uppercase tracking-[0.12em] text-foreground hover:bg-foreground hover:text-background transition-colors"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredCourses.map((course) => (
            <Link
              key={course.id}
              href={`/course/${course.id}`}
              className="group flex flex-col border border-border bg-card p-5 rounded-sm transition-colors hover:border-foreground/70 hover:bg-secondary/35 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground"
            >
              <div className="flex items-start justify-between gap-2 pb-3 border-b border-border/70">
                <span className="text-[11px] font-mono text-muted-foreground tabular-nums">
                  No. {String(course.id).padStart(2, "0")}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.12em] text-muted-foreground border border-border px-2 py-0.5 bg-background/70">
                  {course.domain}
                </span>
              </div>

              <div className="flex-1 py-4">
                <h3 className="font-serif text-lg sm:text-xl font-normal leading-snug text-foreground group-hover:underline decoration-1 underline-offset-4">
                  {course.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {course.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border/70 text-xs font-mono">
                <span className="text-muted-foreground">{course.duration}</span>
                <span className="inline-flex items-center gap-1 uppercase tracking-[0.1em] text-foreground">
                  Open
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 stroke-[1.5]" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
