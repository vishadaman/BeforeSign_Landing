"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { useEarlyAccess } from "@/components/early-access/context";
import { blurReveal } from "@/lib/motion";

export function FinalCta() {
  const { openEarlyAccess } = useEarlyAccess();

  return (
    <section id="final-cta" className="relative overflow-hidden bg-inverse py-28 md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-full bg-[radial-gradient(50%_60%_at_50%_0%,_rgba(0,57,220,0.3)_0%,_transparent_70%)]"
      />
      <Container className="relative flex flex-col items-center gap-8 text-center">
        <Reveal variants={blurReveal}>
          <h2 className="text-balance max-w-2xl text-2xl font-semibold leading-[1.15] tracking-[-0.01em] text-inverse-foreground sm:text-3xl sm:leading-[1.1] sm:tracking-[-0.02em] md:text-4xl">
            Stop signing blind.
            <br className="hidden sm:block" /> Start signing informed.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-lg text-balance text-base leading-relaxed text-white/60">
            We&apos;re onboarding a limited number of pilot partners — no
            credit card, no legal degree required.
          </p>
        </Reveal>
        <Reveal delay={0.2} className="flex flex-col items-center gap-4 sm:flex-row">
          <Button
            size="lg"
            variant="accent"
            magnetic
            onClick={() => openEarlyAccess("final-cta")}
          >
            Request early access
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Button>
          <Button
            size="lg"
            variant="ghost"
            className="text-inverse-foreground hover:bg-white/10"
            asChild
          >
            <a href="#faq">Read the FAQ</a>
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
