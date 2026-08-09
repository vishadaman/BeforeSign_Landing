"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { useScrolled } from "@/hooks/use-scrolled";
import { useEarlyAccess } from "@/components/early-access/context";
import { NAV_LINKS } from "@/lib/constants/nav";
import { cn } from "@/lib/utils";

function NavAnchor({ href, label, onClick }: { href: string; label: string; onClick?: () => void }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="group relative py-2 text-sm font-medium text-ink-secondary transition-colors duration-[var(--duration-fast)] hover:text-ink"
    >
      {label}
      <span
        aria-hidden
        className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-ink transition-transform duration-[var(--duration-base)] ease-[var(--ease-out)] group-hover:scale-x-100"
      />
    </a>
  );
}

export function Navbar() {
  const scrolled = useScrolled(16);
  const [open, setOpen] = React.useState(false);
  const { openEarlyAccess } = useEarlyAccess();

  React.useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-out)]",
        scrolled || open
          ? "border-b border-border bg-paper/80 backdrop-blur-md shadow-xs"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-18 items-center justify-between">
        <a href="#home" className="shrink-0" aria-label="BeforeSign home">
          <Logo />
        </a>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavAnchor key={link.href} href={link.href} label={link.label} />
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button variant="ghost" size="sm" asChild>
            <a href="/signin">Log in</a>
          </Button>
          <Button
            variant="primary"
            size="sm"
            magnetic
            onClick={() => openEarlyAccess("navbar")}
          >
            Request early access
          </Button>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-b border-border bg-paper lg:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-ink-secondary transition-colors hover:bg-surface hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2 px-3 pb-2">
                <div className="flex items-center justify-between px-0 py-1">
                  <span className="text-sm font-medium text-ink-secondary">Theme</span>
                  <ThemeToggle />
                </div>
                <Button variant="secondary" size="md" asChild>
                  <a href="/signin" onClick={() => setOpen(false)}>
                    Log in
                  </a>
                </Button>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => {
                    setOpen(false);
                    openEarlyAccess("navbar-mobile");
                  }}
                >
                  Request early access
                </Button>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
