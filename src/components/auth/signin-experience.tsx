"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  PartyPopper,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { BackgroundGrid, LightRays } from "@/components/motion/background-grid";
import { FloatingPreviewCard } from "@/components/auth/floating-preview-card";
import { IconGoogle, IconGitHub } from "@/components/icons/social";
import { useEarlyAccess } from "@/components/early-access/context";
import { isValidEmail, cn } from "@/lib/utils";

type Mode = "signin" | "signup";
type Status = "idle" | "loading" | "done";

const MODES: { id: Mode; label: string }[] = [
  { id: "signin", label: "Sign in" },
  { id: "signup", label: "Create account" },
];

export function SignInExperience() {
  const [mode, setMode] = React.useState<Mode>("signin");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [status, setStatus] = React.useState<Status>("idle");
  const [touched, setTouched] = React.useState(false);
  const { openEarlyAccess } = useEarlyAccess();

  const emailValid = isValidEmail(email);
  const passwordValid = password.length >= 8;

  function handleModeChange(next: Mode) {
    setMode(next);
    setStatus("idle");
    setTouched(false);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched(true);
    if (!emailValid || !passwordValid) return;
    setStatus("loading");
    window.setTimeout(() => setStatus("done"), 1100);
  }

  return (
    <div className="relative flex min-h-screen flex-col lg:flex-row">
      <div className="relative flex w-full flex-col justify-between px-6 py-8 sm:px-10 lg:w-[46%] lg:px-16 lg:py-12">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="BeforeSign home">
            <Logo />
          </Link>
          <Badge variant="outline" size="sm">
            Preview
          </Badge>
        </div>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-8 py-12">
          <div className="relative grid grid-cols-2 rounded-full bg-surface p-1" role="tablist" aria-label="Sign in or create account">
            <motion.div
              aria-hidden
              className="absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-paper shadow-sm"
              animate={{ x: mode === "signin" ? 4 : "calc(100% + 4px)" }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
            />
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={mode === m.id}
                onClick={() => handleModeChange(m.id)}
                className={cn(
                  "relative z-10 rounded-full py-2 text-sm font-medium transition-colors duration-[var(--duration-fast)]",
                  mode === m.id ? "text-ink" : "text-ink-tertiary hover:text-ink-secondary",
                )}
              >
                {m.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {status === "done" ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center gap-5 text-center"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-subtle text-accent">
                  <PartyPopper className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <div className="flex flex-col gap-2">
                  <h1 className="text-xl font-semibold text-ink">This is a preview build</h1>
                  <p className="text-balance text-sm leading-relaxed text-ink-secondary">
                    Sign-in isn&apos;t connected to a real account yet — BeforeSign is
                    still in private pilot. Request early access instead, and
                    we&apos;ll reach out when it&apos;s your turn.
                  </p>
                </div>
                <Button size="md" magnetic onClick={() => openEarlyAccess("signin-preview")}>
                  Request early access
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </Button>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="text-xs font-medium text-ink-tertiary hover:text-ink"
                >
                  Back to form
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-7"
              >
                <div className="flex flex-col gap-2 text-center">
                  <h1 className="text-2xl font-semibold text-ink">
                    {mode === "signin" ? "Welcome back" : "Create your account"}
                  </h1>
                  <p className="text-sm text-ink-secondary">
                    {mode === "signin"
                      ? "Sign in to review your contracts."
                      : "Start understanding contracts in minutes."}
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <Button variant="secondary" size="md" className="w-full justify-center gap-3">
                    <IconGoogle className="h-4 w-4" />
                    Continue with Google
                  </Button>
                  <Button variant="secondary" size="md" className="w-full justify-center gap-3">
                    <IconGitHub className="h-4 w-4" strokeWidth={1.8} />
                    Continue with GitHub
                  </Button>
                </div>

                <div className="flex items-center gap-3" aria-hidden>
                  <span className="h-px flex-1 bg-border" />
                  <span className="text-2xs font-medium uppercase tracking-[0.1em] text-ink-tertiary">
                    or
                  </span>
                  <span className="h-px flex-1 bg-border" />
                </div>

                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                  <label className="flex flex-col gap-1.5 text-left">
                    <span className="text-xs font-medium text-ink-secondary">Email</span>
                    <div className="relative">
                      <Mail
                        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-tertiary"
                        strokeWidth={1.7}
                      />
                      <Input
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="you@company.com"
                        className="pl-11 pr-10"
                        aria-invalid={touched && !emailValid}
                      />
                      <AnimatePresence>
                        {email && emailValid ? (
                          <motion.span
                            initial={{ opacity: 0, scale: 0.6 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.6 }}
                            transition={{ duration: 0.18 }}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-risk-low"
                            aria-hidden
                          >
                            <Check className="h-4 w-4" strokeWidth={2.4} />
                          </motion.span>
                        ) : null}
                      </AnimatePresence>
                    </div>
                    {touched && !emailValid ? (
                      <span className="text-2xs text-risk-high">Enter a valid email address.</span>
                    ) : null}
                  </label>

                  <label className="flex flex-col gap-1.5 text-left">
                    <span className="text-xs font-medium text-ink-secondary">Password</span>
                    <div className="relative">
                      <Lock
                        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-tertiary"
                        strokeWidth={1.7}
                      />
                      <Input
                        type={showPassword ? "text" : "password"}
                        autoComplete={mode === "signin" ? "current-password" : "new-password"}
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="••••••••"
                        className="pl-11 pr-11"
                        aria-invalid={touched && !passwordValid}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-tertiary transition-colors hover:text-ink"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" strokeWidth={1.7} />
                        ) : (
                          <Eye className="h-4 w-4" strokeWidth={1.7} />
                        )}
                      </button>
                    </div>
                    {mode === "signup" ? (
                      <div className="mt-1 flex gap-1" aria-hidden>
                        {[0, 1, 2, 3].map((i) => (
                          <span
                            key={i}
                            className={cn(
                              "h-1 flex-1 rounded-full transition-colors duration-[var(--duration-base)]",
                              password.length > i * 2.5 ? "bg-accent" : "bg-border",
                            )}
                          />
                        ))}
                      </div>
                    ) : null}
                    {touched && !passwordValid ? (
                      <span className="text-2xs text-risk-high">At least 8 characters.</span>
                    ) : null}
                  </label>

                  {mode === "signin" ? (
                    <div className="flex justify-end">
                      <button
                        type="button"
                        className="text-xs font-medium text-accent hover:underline underline-offset-2"
                      >
                        Forgot password?
                      </button>
                    </div>
                  ) : null}

                  <Button
                    type="submit"
                    size="lg"
                    magnetic
                    className="w-full justify-center"
                    disabled={status === "loading"}
                  >
                    {status === "loading" ? (
                      <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                    ) : (
                      <>
                        {mode === "signin" ? "Sign in" : "Create account"}
                        <ArrowRight className="h-4 w-4" strokeWidth={2} />
                      </>
                    )}
                  </Button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p className="text-center text-xs text-ink-tertiary">
          <Link href="/" className="inline-flex items-center gap-1.5 transition-colors hover:text-ink">
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
            Back to homepage
          </Link>
        </p>
      </div>

      <div className="relative hidden flex-1 items-center justify-center overflow-hidden bg-surface lg:flex">
        <BackgroundGrid />
        <LightRays />
        <FloatingPreviewCard />
      </div>
    </div>
  );
}
