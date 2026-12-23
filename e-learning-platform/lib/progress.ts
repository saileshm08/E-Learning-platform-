import type { Course } from "@/lib/courses"

export interface CourseProgressEntry {
  videoProgress: number
  lessonCompleted: boolean
  quizCompleted: boolean
  quizScore: number
  updatedAt: string
}

export type ProgressMap = Record<number, CourseProgressEntry>

const STORAGE_KEY = "folio-course-progress-v1"
const PROGRESS_EVENT = "folio-progress-updated"

export const defaultProgressEntry: CourseProgressEntry = {
  videoProgress: 0,
  lessonCompleted: false,
  quizCompleted: false,
  quizScore: 0,
  updatedAt: "",
}

export function loadProgressMap(): ProgressMap {
  if (typeof window === "undefined") return {}
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === "object" ? (parsed as ProgressMap) : {}
  } catch {
    return {}
  }
}

export function getCourseProgressEntry(courseId: number): CourseProgressEntry {
  const map = loadProgressMap()
  return map[courseId] ?? { ...defaultProgressEntry }
}

export function updateCourseProgress(
  courseId: number,
  patch: Partial<CourseProgressEntry>
): ProgressMap {
  if (typeof window === "undefined") return {}
  const map = loadProgressMap()
  const existing = map[courseId] ?? { ...defaultProgressEntry }
  const nextEntry: CourseProgressEntry = {
    ...existing,
    ...patch,
    updatedAt: new Date().toISOString(),
  }
  const nextMap: ProgressMap = {
    ...map,
    [courseId]: nextEntry,
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextMap))
    window.dispatchEvent(new CustomEvent(PROGRESS_EVENT))
  } catch {
    // Ignore storage quota or private-mode errors
  }
  return nextMap
}

export function resetAllProgress(): void {
  if (typeof window === "undefined") return
  try {
    window.localStorage.removeItem(STORAGE_KEY)
    window.dispatchEvent(new CustomEvent(PROGRESS_EVENT))
  } catch {
    // Ignore storage errors
  }
}

export function subscribeProgress(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {}
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) callback()
  }
  window.addEventListener(PROGRESS_EVENT, callback)
  window.addEventListener("storage", handleStorage)
  return () => {
    window.removeEventListener(PROGRESS_EVENT, callback)
    window.removeEventListener("storage", handleStorage)
  }
}

export function calculateCourseCompletion(
  course: Pick<Course, "quiz">,
  entry?: CourseProgressEntry
): { percent: number; completed: boolean } {
  if (!entry) return { percent: 0, completed: false }
  const hasQuiz = course.quiz.length > 0

  if (hasQuiz) {
    const lessonPercent = entry.lessonCompleted
      ? 50
      : Math.min(49, Math.round((entry.videoProgress / 100) * 50))
    const quizPercent = entry.quizCompleted ? 50 : 0
    const percent = Math.min(100, lessonPercent + quizPercent)
    return {
      percent,
      completed: entry.lessonCompleted && entry.quizCompleted,
    }
  }

  const percent = entry.lessonCompleted
    ? 100
    : Math.min(99, Math.round(entry.videoProgress))
  return {
    percent,
    completed: entry.lessonCompleted,
  }
}
