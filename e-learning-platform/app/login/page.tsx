"use client"

import { useState } from "react"
import Link from "next/link"
import { Eye, EyeOff, ArrowRight, Check } from "lucide-react"
import { AuthShell } from "@/components/auth-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

interface FormErrors {
  email?: string
  password?: string
}

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [forgotNotice, setForgotNotice] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!email.trim()) {
      next.email = "Please enter your email address."
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address."
    }
    if (!password) {
      next.password = "Please enter your password."
    } else if (password.length < 6) {
      next.password = "Password must be at least 6 characters."
    }
    return next
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setForgotNotice(false)
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true)
    }
  }

  return (
    <AuthShell
      editionLabel="Reader Access · Sign In"
      headline="Pick up right where you left off."
      description="Sign in to revisit your study log, continue video lessons, and keep track of quiz scores in one quiet space."
      highlights={[
        {
          num: "01",
          title: "Distraction-free reading",
          detail: "Warm matte paper contrast tuned for long, comfortable study sessions.",
        },
        {
          num: "02",
          title: "Personal progress log",
          detail: "Monitor course completion and assessment scores across every discipline.",
        },
        {
          num: "03",
          title: "Self-paced catalogue",
          detail: "Ten curated technical courses you can open on phone, tablet, or desktop.",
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
              Demo Session Active
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-normal text-foreground">
              Welcome back
            </h2>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              You are signed in as <span className="text-foreground font-medium">{email}</span>
              {rememberMe ? " (session remembered on this device)." : "."} This is a frontend
              preview—connect an authentication backend to persist real accounts.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button
              asChild
              className="rounded-sm font-mono text-xs uppercase tracking-[0.12em]"
            >
              <Link href="/dashboard">
                Go to Dashboard
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setSubmitted(false)
                setPassword("")
              }}
              className="rounded-sm font-mono text-xs uppercase tracking-[0.12em]"
            >
              Use Another Account
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className="pb-6 border-b border-border/70">
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-muted-foreground">
              Account
            </p>
            <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-normal text-foreground">
              Log in to Folio
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Enter your email and password to continue.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div className="space-y-2">
              <Label
                htmlFor="login-email"
                className="text-xs font-mono uppercase tracking-[0.1em] text-foreground"
              >
                Email Address
              </Label>
              <Input
                id="login-email"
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

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label
                  htmlFor="login-password"
                  className="text-xs font-mono uppercase tracking-[0.1em] text-foreground"
                >
                  Password
                </Label>
                <button
                  type="button"
                  onClick={() => setForgotNotice((prev) => !prev)}
                  className="text-[11px] font-mono text-muted-foreground hover:text-foreground underline underline-offset-4 transition-colors"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Input
                  id="login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }))
                  }}
                  aria-invalid={Boolean(errors.password)}
                  className="h-11 pr-11 bg-background border-input focus-visible:ring-1 focus-visible:ring-foreground focus-visible:ring-offset-0 rounded-sm"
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
              {forgotNotice && (
                <p className="text-xs text-muted-foreground border-l-2 border-border pl-3 py-1">
                  Password reset emails are disabled in this demo preview. Enter any valid
                  email and a 6+ character password to test signing in.
                </p>
              )}
            </div>

            <div className="flex items-center space-x-2.5 pt-1">
              <Checkbox
                id="remember-me"
                checked={rememberMe}
                onCheckedChange={(checked) => setRememberMe(checked === true)}
                className="rounded-[2px]"
              />
              <Label
                htmlFor="remember-me"
                className="text-sm font-normal text-muted-foreground cursor-pointer"
              >
                Keep me signed in on this device
              </Label>
            </div>

            <Button
              type="submit"
              className="w-full h-11 rounded-sm font-mono text-xs uppercase tracking-[0.14em]"
            >
              Log in
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </form>

          <div className="mt-8 pt-6 border-t border-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
            <span className="text-muted-foreground">New to Folio?</span>
            <Link
              href="/signup"
              className="font-mono text-xs uppercase tracking-[0.12em] text-foreground underline underline-offset-4 hover:text-muted-foreground transition-colors"
            >
              Create an account
            </Link>
          </div>
        </>
      )}
    </AuthShell>
  )
}
