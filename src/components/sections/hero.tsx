"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { UploadToReportVisual } from "@/components/sections/hero/upload-to-report";
import { BackgroundGrid, LightRays } from "@/components/motion/background-grid";
import { useEarlyAccess } from "@/components/early-access/context";
import { blurReveal, fadeUp, staggerContainer } from "@/lib/motion";

export function Hero() {
  const { openEarlyAccess } = useEarlyAccess();

  return (
    <section id="home" className="relative overflow-hidden pt-40 pb-24 md:pt-48 md:pb-32">
      <BackgroundGrid />
      <LightRays />

      <Container>
        <motion.div
          initial="hidden"
          animate="show"
          variants={staggerContainer(0.1)}
          className="mx-auto flex max-w-3xl flex-col items-center gap-7 text-center"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-1.5 text-xs font-medium text-ink-secondary"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Now reading contracts in 11 languages
          </motion.span>

          <motion.h1
            variants={blurReveal}
            className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl sm:tracking-[-0.035em] md:text-6xl md:leading-[1.02]"
          >
            Know everything.
            <br className="hidden sm:block" /> Before you sign.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-balance max-w-xl text-base leading-relaxed text-ink-secondary md:text-lg"
          >
            Upload any contract. BeforeSign reads every clause, flags the
            risk, and explains it in plain English — in minutes, not days.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-col items-center gap-4 sm:flex-row"
          >
            <Button size="lg" magnetic onClick={() => openEarlyAccess("hero")}>
              Request early access
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <a href="#how-it-works">
                <PlayCircle className="h-4 w-4" strokeWidth={1.8} />
                See how it works
              </a>
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
          className="mx-auto mt-20 max-w-4xl [perspective:1400px]"
        >
          <UploadToReportVisual />
        </motion.div>
      </Container>
    </section>
  );
}
