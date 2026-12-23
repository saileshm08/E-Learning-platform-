"use client"

import { useState } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import type { QuizQuestion } from "@/lib/courses"

interface QuizProps {
  questions: QuizQuestion[]
  onComplete: (score: number) => void
}

export function Quiz({ questions, onComplete }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])

  if (!questions.length) {
    return null
  }

  const question = questions[currentQuestion]
  const selectedAnswer = answers[currentQuestion]

  const handleAnswer = (answer: number) => {
    setAnswers((prev) => {
      const next = [...prev]
      next[currentQuestion] = answer
      return next
    })
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1)
    }
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
    } else {
      const score = questions.reduce((total, q, index) => {
        return total + (answers[index] === q.correctAnswer ? 1 : 0)
      }, 0)
      onComplete(score)
    }
  }

  return (
    <div className="mt-8 p-6 sm:p-8 bg-card border border-border rounded-sm">
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-border/70">
        <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-muted-foreground">
          Assessment Sheet
        </span>
        <span className="text-xs font-mono text-foreground tabular-nums">
          Question {currentQuestion + 1} / {questions.length}
        </span>
      </div>

      <h2 className="mt-6 font-serif text-2xl font-normal leading-snug text-foreground">
        {question.question}
      </h2>

      <RadioGroup
        value={selectedAnswer !== undefined ? selectedAnswer.toString() : ""}
        onValueChange={(value) => handleAnswer(Number.parseInt(value, 10))}
        className="mt-6 space-y-2.5"
      >
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index
          const id = `q-${currentQuestion}-option-${index}`
          return (
            <Label
              key={id}
              htmlFor={id}
              className={cn(
                "flex items-center gap-3 p-3.5 sm:p-4 border rounded-sm cursor-pointer font-normal text-sm transition-colors",
                isSelected
                  ? "border-foreground bg-secondary/70 text-foreground"
                  : "border-border bg-background/60 text-foreground/90 hover:border-foreground/50"
              )}
            >
              <RadioGroupItem value={index.toString()} id={id} />
              <span className="leading-relaxed">{option}</span>
            </Label>
          )
        })}
      </RadioGroup>

      <div className="mt-8 pt-5 border-t border-border/70 flex items-center justify-between gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          className="rounded-sm font-mono text-xs uppercase tracking-[0.1em]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Previous
        </Button>

        <Button
          type="button"
          onClick={handleNext}
          disabled={selectedAnswer === undefined}
          className="rounded-sm font-mono text-xs uppercase tracking-[0.1em]"
        >
          {currentQuestion < questions.length - 1 ? "Next" : "Finish"}
          <ArrowRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  )
}
