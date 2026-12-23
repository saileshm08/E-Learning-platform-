"use client"

import { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import { ArrowUpRight, RotateCcw } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { courses } from "@/lib/courses"
import {
  loadProgressMap,
  subscribeProgress,
  resetAllProgress,
  calculateCourseCompletion,
  type ProgressMap,
} from "@/lib/progress"
import { cn } from "@/lib/utils"

interface EnrolledCourse {
  id: number
  title: string
  domain: string
  duration: string
  progress: number
  completed: boolean
  started: boolean
  quizScore: number
  quizCompleted: boolean
  hasQuiz: boolean
}

type StatusFilter = "all" | "in-progress" | "completed"

export default function Dashboard() {
  const [progressMap, setProgressMap] = useState<ProgressMap>({})
  const [filter, setFilter] = useState<StatusFilter>("all")

  useEffect(() => {
    setProgressMap(loadProgressMap())
    return subscribeProgress(() => {
      setProgressMap(loadProgressMap())
    })
  }, [])

  const enrolledCourses = useMemo<EnrolledCourse[]>(() => {
    return courses.map((course) => {
      const entry = progressMap[course.id]
      const { percent, completed } = calculateCourseCompletion(course, entry)
      return {
        id: course.id,
        title: course.title,
        domain: course.domain,
        duration: course.duration,
        progress: percent,
        completed,
        started: percent > 0 || Boolean(entry?.lessonCompleted || entry?.quizCompleted),
        quizScore: entry?.quizScore ?? 0,
        quizCompleted: Boolean(entry?.quizCompleted),
        hasQuiz: course.quiz.length > 0,
      }
    })
  }, [progressMap])

  const stats = useMemo(() => {
    const completedCount = enrolledCourses.filter((c) => c.completed).length
    const inProgressCount = enrolledCourses.filter((c) => c.started && !c.completed).length
    const avgProgress = Math.round(
      enrolledCourses.reduce((sum, c) => sum + c.progress, 0) / enrolledCourses.length
    )
    const scored = enrolledCourses.filter((c) => c.quizCompleted)
    const avgScore = scored.length
      ? (scored.reduce((sum, c) => sum + c.quizScore, 0) / scored.length).toFixed(1)
      : "—"
    const hasAnyProgress = enrolledCourses.some((c) => c.started || c.completed)
    return {
      total: enrolledCourses.length,
      completed: completedCount,
      inProgress: inProgressCount,
      avgProgress,
      avgScore,
      hasAnyProgress,
    }
  }, [enrolledCourses])

  const visibleCourses = useMemo(() => {
    if (filter === "completed") return enrolledCourses.filter((c) => c.completed)
    if (filter === "in-progress") return enrolledCourses.filter((c) => c.started && !c.completed)
    return enrolledCourses
  }, [enrolledCourses, filter])

  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Header */}
      <header className="pb-5 border-b border-border">
        <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-muted-foreground">
          Study Log
        </p>
        <div className="mt-1.5 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
            Your Progress
          </h1>
          <div className="flex flex-wrap items-center gap-4">
            <p className="text-xs font-mono text-muted-foreground">
              Updates only as you complete lessons &amp; quizzes
            </p>
            {stats.hasAnyProgress && (
              <button
                type="button"
                onClick={resetAllProgress}
                className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.1em] text-muted-foreground hover:text-foreground border border-border px-2.5 py-1 rounded-sm transition-colors"
              >
                <RotateCcw className="h-3 w-3 stroke-[1.5]" />
                Reset
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Summary Metrics */}
      <section
        aria-label="Progress summary"
        className="mt-5 grid grid-cols-2 lg:grid-cols-4 border border-border bg-card divide-y sm:divide-y-0 divide-border rounded-sm"
      >
        <div className="p-4 sm:p-5 border-r border-border lg:border-b-0">
          <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-muted-foreground">
            Enrolled
          </p>
          <p className="mt-1 font-serif text-2xl sm:text-3xl text-foreground tabular-nums">
            {String(stats.total).padStart(2, "0")}
          </p>
        </div>
        <div className="p-4 sm:p-5 lg:border-r border-border">
          <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-muted-foreground">
            In Progress
          </p>
          <p className="mt-1 font-serif text-2xl sm:text-3xl text-foreground tabular-nums">
            {String(stats.inProgress).padStart(2, "0")}
          </p>
        </div>
        <div className="p-4 sm:p-5 border-r border-border border-t lg:border-t-0">
          <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-muted-foreground">
            Completed
          </p>
          <p className="mt-1 font-serif text-2xl sm:text-3xl text-foreground tabular-nums">
            {String(stats.completed).padStart(2, "0")}
          </p>
        </div>
        <div className="p-4 sm:p-5 border-t lg:border-t-0">
          <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-muted-foreground">
            Avg. Completion / Quiz
          </p>
          <p className="mt-1 font-serif text-2xl sm:text-3xl text-foreground tabular-nums">
            {stats.avgProgress}%
            <span className="ml-2 text-xs sm:text-sm font-mono text-muted-foreground">
              {stats.avgScore === "—" ? "" : `(${stats.avgScore}/10)`}
            </span>
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="mt-5 mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2" role="tablist" aria-label="Filter enrolled courses">
          {(
            [
              { id: "all", label: "All" },
              { id: "in-progress", label: "In Progress" },
              { id: "completed", label: "Completed" },
            ] as { id: StatusFilter; label: string }[]
          ).map((tab) => {
            const active = filter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={cn(
                  "px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.12em] border rounded-sm transition-colors",
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-muted-foreground hover:border-foreground/60 hover:text-foreground"
                )}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
        <p className="text-xs font-mono text-muted-foreground tabular-nums">
          {visibleCourses.length} {visibleCourses.length === 1 ? "course" : "courses"}
        </p>
      </div>

      {/* Course Cards */}
      {visibleCourses.length === 0 ? (
        <div className="border border-dashed border-border bg-card/60 p-8 sm:p-10 text-center rounded-sm">
          <p className="font-serif text-lg text-foreground">
            {filter === "completed"
              ? "No completed courses yet."
              : "No courses in progress yet."}
          </p>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Open any course to watch the lesson and record your real progress.
          </p>
          <button
            type="button"
            onClick={() => setFilter("all")}
            className="mt-4 inline-flex items-center justify-center border border-foreground px-4 py-2 text-xs font-mono uppercase tracking-[0.12em] text-foreground hover:bg-foreground hover:text-background transition-colors"
          >
            View All Courses
          </button>
        </div>
      ) : (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleCourses.map((course) => (
            <article
              key={course.id}
              className="flex flex-col border border-border bg-card p-5 rounded-sm transition-colors hover:border-foreground/50"
            >
              <div className="flex items-start justify-between gap-2 mb-2.5">
                <span className="text-[11px] font-mono text-muted-foreground tabular-nums">
                  No. {String(course.id).padStart(2, "0")}
                </span>
                {course.completed ? (
                  <Badge
                    variant="success"
                    className="rounded-sm font-mono text-[10px] uppercase tracking-[0.1em] font-normal"
                  >
                    Completed
                  </Badge>
                ) : (
                  <span className="text-[10px] font-mono uppercase tracking-[0.12em] text-muted-foreground text-right">
                    {course.domain}
                  </span>
                )}
              </div>

              <h2 className="font-serif text-lg sm:text-xl font-normal leading-snug text-foreground mb-4">
                {course.title}
              </h2>

              <div className="mt-auto space-y-3">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-muted-foreground">
                      {course.started ? "Progress" : "Not started"}
                    </span>
                    <span className="text-foreground tabular-nums">{course.progress}%</span>
                  </div>
                  <Progress
                    value={course.progress}
                    className="h-1.5 w-full rounded-none bg-secondary"
                  />
                </div>

                {course.quizCompleted && (
                  <p className="text-xs font-mono text-muted-foreground tabular-nums">
                    Quiz Score: <span className="text-foreground">{course.quizScore}/10</span>
                  </p>
                )}

                <div className="pt-3 border-t border-border/70 flex items-center justify-between text-xs font-mono">
                  <span className="text-muted-foreground">{course.duration}</span>
                  <Link
                    href={`/course/${course.id}`}
                    className="inline-flex items-center gap-1 uppercase tracking-[0.1em] text-foreground hover:underline underline-offset-4"
                  >
                    {course.completed ? "Review" : course.started ? "Continue" : "Start"}
                    <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5]" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
