"use client"

import { useState } from "react"
import Link from "next/link"
import { Eye, EyeOff, ArrowRight, Check } from "lucide-react"
import { AuthShell } from "@/components/auth-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

interface FormErrors {
  fullName?: string
  email?: string
  password?: string
  confirmPassword?: string
  terms?: string
}

export default function SignupPage() {
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const passwordRules = [
    { label: "At least 8 characters", met: password.length >= 8 },
    { label: "Contains a number", met: /\d/.test(password) },
    { label: "Contains a letter", met: /[a-zA-Z]/.test(password) },
  ]

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!fullName.trim() || fullName.trim().length < 2) {
      next.fullName = "Please enter your full name."
    }
    if (!email.trim()) {
      next.email = "Please enter your email address."
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address."
    }
    if (!password) {
      next.password = "Please choose a password."
    } else if (password.length < 8) {
      next.password = "Password must be at least 8 characters long."
    }
    if (!confirmPassword) {
      next.confirmPassword = "Please confirm your password."
    } else if (confirmPassword !== password) {
      next.confirmPassword = "Passwords do not match."
    }
    if (!acceptedTerms) {
      next.terms = "Please agree to the terms to create an account."
    }
    return next
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true)
    }
  }

  return (
    <AuthShell
      editionLabel="New Reader · Registration"
      headline="Begin a calmer way to learn."
      description="Create a free Folio account to organize your courses, follow self-paced video lessons, and record your quiz results."
      highlights={[
        {
          num: "01",
          title: "Open curriculum access",
          detail: "Explore web, backend, data science, AI, mobile, cloud, and security tracks.",
        },
        {
          num: "02",
          title: "Clear progress tracking",
          detail: "Keep a minimalist log of completed chapters and assessment scores.",
        },
        {
          num: "03",
          title: "Built for every screen",
          detail: "Responsive editorial layout that reads cleanly from phone to desktop.",
        },
      ]}
    >
      {submitted ? (
        <div className="space-y-6 py-4">
          <div className="inline-flex h-10 w-10 items-center justify-center border border-success/50 bg-success/10 text-success rounded-sm">
            <Check className="h-5 w-5 stroke-[1.5]" />
          </div>
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-muted-foreground">
              Registration Preview Complete
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-normal text-foreground">
              Welcome, {fullName.trim()}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Your demo profile for <span className="text-foreground font-medium">{email}</span> is
              ready. This is a frontend preview—no backend database is connected yet.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button
              asChild
              className="rounded-sm font-mono text-xs uppercase tracking-[0.12em]"
            >
              <Link href="/dashboard">
                Open Dashboard
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-sm font-mono text-xs uppercase tracking-[0.12em]"
            >
              <Link href="/login">Go to Log in</Link>
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className="pb-6 border-b border-border/70">
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-muted-foreground">
              Membership
            </p>
            <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-normal text-foreground">
              Create your account
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Start learning in under a minute—no credit card required.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div className="space-y-2">
              <Label
                htmlFor="signup-name"
                className="text-xs font-mono uppercase tracking-[0.1em] text-foreground"
              >
                Full Name
              </Label>
              <Input
                id="signup-name"
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="Alex Morgan"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value)
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }))
                }}
                aria-invalid={Boolean(errors.fullName)}
                className="h-11 bg-background border-input focus-visible:ring-1 focus-visible:ring-foreground focus-visible:ring-offset-0 rounded-sm"
              />
              {errors.fullName && (
                <p className="text-xs text-destructive" role="alert">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="signup-email"
                className="text-xs font-mono uppercase tracking-[0.1em] text-foreground"
              >
                Email Address
              </Label>
              <Input
                id="signup-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                }}
                aria-invalid={Boolean(errors.email)}
                className="h-11 bg-background border-input focus-visible:ring-1 focus-visible:ring-foreground focus-visible:ring-offset-0 rounded-sm"
              />
              {errors.email && (
                <p className="text-xs text-destructive" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label
                  htmlFor="signup-password"
                  className="text-xs font-mono uppercase tracking-[0.1em] text-foreground"
                >
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="signup-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Min. 8 chars"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }))
                    }}
                    aria-invalid={Boolean(errors.password)}
                    className="h-11 pr-10 bg-background border-input focus-visible:ring-1 focus-visible:ring-foreground focus-visible:ring-offset-0 rounded-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-0.5"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 stroke-[1.5]" />
                    ) : (
                      <Eye className="h-4 w-4 stroke-[1.5]" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-destructive" role="alert">
                    {errors.password}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="signup-confirm"
                  className="text-xs font-mono uppercase tracking-[0.1em] text-foreground"
                >
                  Confirm Password
                </Label>
                <Input
                  id="signup-confirm"
                  name="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Repeat password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value)
                    if (errors.confirmPassword) {
                      setErrors((prev) => ({ ...prev, confirmPassword: undefined }))
                    }
                  }}
                  aria-invalid={Boolean(errors.confirmPassword)}
                  className="h-11 bg-background border-input focus-visible:ring-1 focus-visible:ring-foreground focus-visible:ring-offset-0 rounded-sm"
                />
                {errors.confirmPassword && (
                  <p className="text-xs text-destructive" role="alert">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
            </div>

            {/* Subtle E-Paper Password Checklist */}
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] font-mono">
              {passwordRules.map((rule) => (
                <li
                  key={rule.label}
                  className={cn(
                    "inline-flex items-center gap-1.5 transition-colors",
                    rule.met ? "text-success" : "text-muted-foreground"
                  )}
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full border",
                      rule.met ? "bg-success border-success" : "border-muted-foreground/60"
                    )}
                    aria-hidden="true"
                  />
                  {rule.label}
                </li>
              ))}
            </ul>

            <div className="space-y-1.5 pt-1">
              <div className="flex items-start space-x-2.5">
                <Checkbox
                  id="accept-terms"
                  checked={acceptedTerms}
                  onCheckedChange={(checked) => {
                    setAcceptedTerms(checked === true)
                    if (errors.terms) setErrors((prev) => ({ ...prev, terms: undefined }))
                  }}
                  className="mt-0.5 rounded-[2px]"
                />
                <Label
                  htmlFor="accept-terms"
                  className="text-sm font-normal text-muted-foreground leading-snug cursor-pointer"
                >
                  I agree to the terms of use and acknowledge that this demo stores no server-side
                  credentials.
                </Label>
              </div>
              {errors.terms && (
                <p className="text-xs text-destructive pl-6" role="alert">
                  {errors.terms}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full h-11 rounded-sm font-mono text-xs uppercase tracking-[0.14em]"
            >
              Create Account
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </form>

          <div className="mt-8 pt-6 border-t border-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
            <span className="text-muted-foreground">Already have an account?</span>
            <Link
              href="/login"
              className="font-mono text-xs uppercase tracking-[0.12em] text-foreground underline underline-offset-4 hover:text-muted-foreground transition-colors"
            >
              Log in instead
            </Link>
          </div>
        </>
      )}
    </AuthShell>
  )
}
