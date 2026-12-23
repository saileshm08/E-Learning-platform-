"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Check } from "lucide-react"
import { VideoPlayer } from "@/components/video-player"
import { Quiz } from "@/components/quiz"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { courses } from "@/lib/courses"
import {
  getCourseProgressEntry,
  updateCourseProgress,
  calculateCourseCompletion,
} from "@/lib/progress"

export default function CoursePage({ params }: { params: { id: string } }) {
  const course = courses.find((c) => c.id === Number.parseInt(params.id, 10))
  const courseId = course?.id ?? -1

  const [videoProgress, setVideoProgress] = useState(0)
  const [videoCompleted, setVideoCompleted] = useState(false)
  const [quizStarted, setQuizStarted] = useState(false)
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [quizScore, setQuizScore] = useState(0)

  useEffect(() => {
    if (courseId < 0) return
    const saved = getCourseProgressEntry(courseId)
    setVideoProgress(saved.videoProgress)
    setVideoCompleted(saved.lessonCompleted)
    setQuizCompleted(saved.quizCompleted)
    setQuizScore(saved.quizScore)
  }, [courseId])

  const handleVideoProgress = useCallback(
    (progressPercent: number) => {
      if (courseId < 0) return
      const rounded = Math.round(progressPercent)
      setVideoProgress((prev) => {
        if (rounded <= prev) return prev
        if (rounded - prev >= 5 || rounded >= 95) {
          updateCourseProgress(courseId, { videoProgress: rounded })
        }
        return rounded
      })
    },
    [courseId]
  )

  const handleVideoComplete = useCallback(() => {
    if (courseId < 0) return
    setVideoCompleted(true)
    setVideoProgress(100)
    updateCourseProgress(courseId, {
      videoProgress: 100,
      lessonCompleted: true,
    })
  }, [courseId])

  if (!course) {
    notFound()
  }

  const hasQuiz = course.quiz.length > 0
  const { percent: progressValue } = calculateCourseCompletion(course, {
    videoProgress,
    lessonCompleted: videoCompleted,
    quizCompleted,
    quizScore,
    updatedAt: "",
  })

  const handleQuizComplete = (score: number) => {
    setQuizCompleted(true)
    setQuizScore(score)
    updateCourseProgress(course.id, {
      quizCompleted: true,
      quizScore: score,
    })
  }

  const handleRetakeQuiz = () => {
    setQuizCompleted(false)
    setQuizScore(0)
    setQuizStarted(true)
    updateCourseProgress(course.id, {
      quizCompleted: false,
      quizScore: 0,
    })
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Back Link */}
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.12em] text-muted-foreground hover:text-foreground transition-colors mb-5"
      >
        <ArrowLeft className="h-3.5 w-3.5 stroke-[1.5]" />
        Back to Catalogue
      </Link>

      {/* Course Header */}
      <header className="pb-5 border-b border-border">
        <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.14em] text-muted-foreground mb-2">
          <span>No. {String(course.id).padStart(2, "0")}</span>
          <span aria-hidden="true">·</span>
          <span>{course.domain}</span>
          <span aria-hidden="true">·</span>
          <span>{course.duration}</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-normal leading-tight tracking-tight text-foreground">
          {course.title}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl">
          {course.description}
        </p>
      </header>

      {/* Course Progress Strip */}
      <section className="my-5 p-4 border border-border bg-card rounded-sm space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <span className="uppercase tracking-[0.12em] text-muted-foreground">
            Course Progress
          </span>
          <span className="text-foreground tabular-nums">{progressValue}% complete</span>
        </div>
        <Progress value={progressValue} className="h-1.5 w-full rounded-none bg-secondary" />
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 pt-0.5 text-[11px] font-mono text-muted-foreground">
          <span className={videoCompleted ? "text-foreground inline-flex items-center gap-1.5" : ""}>
            {videoCompleted && <Check className="h-3.5 w-3.5 text-success" />}
            01. Video Lesson
          </span>
          {hasQuiz && (
            <span className={quizCompleted ? "text-foreground inline-flex items-center gap-1.5" : ""}>
              {quizCompleted && <Check className="h-3.5 w-3.5 text-success" />}
              02. Assessment ({course.quiz.length} questions)
            </span>
          )}
        </div>
      </section>

      {/* Video Player */}
      <VideoPlayer
        url={course.videoUrl}
        onComplete={handleVideoComplete}
        onProgress={handleVideoProgress}
      />

      {/* Lesson Completion Action */}
      <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-border pt-5">
        <p className="text-sm text-muted-foreground">
          {videoCompleted
            ? hasQuiz
              ? "Lesson complete. Proceed to the short assessment when ready."
              : "Lesson complete and saved to your Study Log."
            : "Watch the lesson to track progress automatically, or mark it complete when finished."}
        </p>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {!videoCompleted && (
            <Button
              type="button"
              variant="outline"
              onClick={handleVideoComplete}
              className="rounded-sm font-mono text-xs uppercase tracking-[0.1em]"
            >
              Mark Lesson Complete
            </Button>
          )}
          {videoCompleted && hasQuiz && !quizStarted && !quizCompleted && (
            <Button
              type="button"
              onClick={() => setQuizStarted(true)}
              className="rounded-sm font-mono text-xs uppercase tracking-[0.1em]"
            >
              Start Quiz
            </Button>
          )}
          {videoCompleted && !hasQuiz && (
            <Button
              asChild
              variant="outline"
              className="rounded-sm font-mono text-xs uppercase tracking-[0.1em]"
            >
              <Link href="/dashboard">View Dashboard</Link>
            </Button>
          )}
        </div>
      </div>

      {/* Quiz Section */}
      {quizStarted && !quizCompleted && hasQuiz && (
        <Quiz questions={course.quiz} onComplete={handleQuizComplete} />
      )}

      {/* Quiz Result */}
      {quizCompleted && (
        <div
          className={`mt-6 p-5 sm:p-6 border rounded-sm ${
            quizScore >= 6
              ? "border-success/50 bg-success/5"
              : "border-destructive/40 bg-destructive/5"
          }`}
        >
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-muted-foreground">
            Assessment Result
          </p>
          <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-normal text-foreground">
            {quizScore >= 6 ? "Passed with distinction" : "Keep reviewing"}
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {quizScore >= 6
              ? `You answered ${quizScore} of ${course.quiz.length} questions correctly.`
              : `You scored ${quizScore} of ${course.quiz.length}. You need 6 or more to pass.`}
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button
              type="button"
              variant="outline"
              onClick={handleRetakeQuiz}
              className="rounded-sm font-mono text-xs uppercase tracking-[0.1em]"
            >
              Retake Quiz
            </Button>
            <Button
              asChild
              className="rounded-sm font-mono text-xs uppercase tracking-[0.1em]"
            >
              <Link href="/dashboard">View Dashboard</Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
