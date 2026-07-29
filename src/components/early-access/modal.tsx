"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, ShieldCheck, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useEmailSignup } from "@/hooks/use-email-signup";

interface EarlyAccessModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  source: string;
}

export function EarlyAccessModal({ open, onOpenChange, source }: EarlyAccessModalProps) {
  const [email, setEmail] = React.useState("");
  const { status, error, submit, reset } = useEmailSignup(source);

  React.useEffect(() => {
    if (open) return;
    const timeout = setTimeout(() => {
      reset();
      setEmail("");
    }, 300);
    return () => clearTimeout(timeout);
  }, [open, reset]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const company = String(formData.get("company") ?? "");
    await submit(email, company);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <AnimatePresence mode="wait" initial={false}>
          {status === "success" ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-4 py-4 text-center"
            >
              <motion.span
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 340, damping: 20, delay: 0.05 }}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-risk-low-bg text-risk-low"
              >
                <CheckCircle2 className="h-7 w-7" strokeWidth={1.8} />
              </motion.span>
              <div className="flex flex-col gap-1.5">
                <DialogTitle>You&apos;re on the list</DialogTitle>
                <DialogDescription>
                  We&apos;ll reach out at <span className="font-medium text-ink">{email}</span>{" "}
                  within a few days to get you onboarded.
                </DialogDescription>
              </div>
              <Button
                variant="secondary"
                size="md"
                className="mt-2 w-full"
                onClick={() => onOpenChange(false)}
              >
                Done
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-col gap-3">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-accent-subtle px-3 py-1 text-2xs font-medium text-accent">
                  <Sparkles className="h-3 w-3" strokeWidth={2} />
                  Pilot program
                </span>
                <DialogTitle>Request early access</DialogTitle>
                <DialogDescription>
                  Join a small group of pilot partners. We&apos;ll personally onboard you and
                  walk through your first contract together.
                </DialogDescription>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
                <input
                  type="text"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="early-access-email" className="sr-only">
                    Work email
                  </label>
                  <Input
                    id="early-access-email"
                    type="email"
                    required
                    autoFocus
                    placeholder="you@company.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    aria-invalid={status === "error"}
                    aria-describedby={status === "error" ? "early-access-error" : undefined}
                  />
                  <AnimatePresence>
                    {status === "error" && error ? (
                      <motion.p
                        id="early-access-error"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.18 }}
                        className="px-1 text-xs font-medium text-risk-high"
                      >
                        {error}
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </div>

                <Button type="submit" size="lg" className="w-full" disabled={status === "loading"}>
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                      Requesting access…
                    </>
                  ) : (
                    "Request access"
                  )}
                </Button>
              </form>

              <div className="flex items-center gap-2 text-2xs text-ink-tertiary">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
                No spam. No credit card. Unsubscribe anytime.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
