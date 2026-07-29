"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import { IconGitHub, IconLinkedIn, IconX } from "@/components/icons/social";
import { Logo } from "@/components/logo";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useEmailSignup } from "@/hooks/use-email-signup";
import { FOOTER_COLUMNS } from "@/lib/constants/footer";

const SOCIALS = [
  { label: "X (Twitter)", href: "https://x.com", icon: IconX },
  { label: "LinkedIn", href: "https://linkedin.com", icon: IconLinkedIn },
  { label: "GitHub", href: "https://github.com", icon: IconGitHub },
];

export function Footer() {
  const [email, setEmail] = React.useState("");
  const { status, error, submit } = useEmailSignup("footer");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const ok = await submit(email);
    if (ok) setEmail("");
  }

  return (
    <footer className="border-t border-border bg-paper">
      <Container className="grid grid-cols-1 gap-16 py-20 md:grid-cols-[1.3fr_2fr]">
        <div className="flex flex-col gap-6">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-ink-secondary">
            AI contract intelligence for people and teams who refuse to sign
            blind.
          </p>
          <div className="flex max-w-sm flex-col gap-2">
            <AnimatePresence mode="wait" initial={false}>
              {status === "success" ? (
                <motion.p
                  key="success"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="flex h-11 items-center gap-2 text-sm font-medium text-risk-low"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                  You&apos;re on the list — talk soon.
                </motion.p>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleSubmit}
                  className="flex items-center gap-2"
                  aria-label="Request early access to BeforeSign"
                  noValidate
                >
                  <Input
                    type="email"
                    required
                    placeholder="you@company.com"
                    aria-label="Email address"
                    className="h-11"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    aria-invalid={status === "error"}
                  />
                  <Button
                    type="submit"
                    variant="secondary"
                    size="md"
                    className="shrink-0"
                    disabled={status === "loading"}
                  >
                    {status === "loading" ? (
                      <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                    ) : (
                      "Subscribe"
                    )}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
            <AnimatePresence>
              {status === "error" && error ? (
                <motion.p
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
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title} className="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-tertiary">
                {column.title}
              </span>
              <ul className="flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-ink-secondary transition-colors duration-[var(--duration-fast)] hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      <Container className="flex flex-col-reverse items-center justify-between gap-6 border-t border-border py-8 sm:flex-row">
        <p className="text-xs text-ink-tertiary">
          © {new Date().getFullYear()} BeforeSign, Inc. All rights reserved.
        </p>
        <div className="flex items-center gap-2">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              target="_blank"
              rel="noreferrer noopener"
              className="flex h-9 w-9 items-center justify-center rounded-full text-ink-secondary transition-colors duration-[var(--duration-fast)] hover:bg-surface hover:text-ink"
            >
              <social.icon className="h-4 w-4" strokeWidth={1.8} />
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}
