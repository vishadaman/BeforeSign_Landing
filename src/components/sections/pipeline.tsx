"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Container } from "@/components/ui/container";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { fadeUp } from "@/lib/motion";
import { PIPELINE_STAGES } from "@/lib/constants/pipeline";
import { cn } from "@/lib/utils";

const VH_PER_STAGE = 40;

const ACCENT_ON_DARK = "#6f93ff";

function PipelineHeader() {
  return (
    <div className="flex max-w-md flex-col gap-5">
      <span
        className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em]"
        style={{ color: ACCENT_ON_DARK }}
      >
        <span aria-hidden className="h-1 w-1 rounded-full" style={{ backgroundColor: ACCENT_ON_DARK }} />
        How BeforeSign thinks
      </span>
      <h2 className="text-balance text-2xl font-semibold leading-[1.15] tracking-[-0.02em] text-inverse-foreground md:text-3xl">
        Not a chatbot wrapper. A real pipeline.
      </h2>
      <p className="text-balance text-base leading-relaxed text-white/60">
        Every contract passes through the same eight-stage process —
        transparent and consistent, so you can trust the result.
      </p>
    </div>
  );
}

function StageNodes({
  activeIndex,
  lineScale,
  interactive,
}: {
  activeIndex: number;
  lineScale?: MotionValue<number>;
  interactive: boolean;
}) {
  return (
    <ol className="relative flex flex-col gap-0">
      <div aria-hidden className="absolute left-5 top-5 bottom-5 w-px bg-white/10">
        {lineScale ? (
          <motion.div
            style={{ scaleY: lineScale, originY: 0 }}
            className="h-full w-full"
            aria-hidden
          >
            <div
              className="h-full w-full"
              style={{ background: `linear-gradient(to bottom, ${ACCENT_ON_DARK}, ${ACCENT_ON_DARK}66)` }}
            />
          </motion.div>
        ) : (
          <div
            className="h-full w-full"
            style={{ background: `linear-gradient(to bottom, ${ACCENT_ON_DARK}, ${ACCENT_ON_DARK}66)` }}
          />
        )}
      </div>

      {PIPELINE_STAGES.map((stage, index) => {
        const isActive = interactive && index === activeIndex;
        const isPast = interactive && index < activeIndex;
        return (
          <li key={stage.title} className="relative flex items-center gap-5 py-3">
            <span
              className={cn(
                "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                isActive || !interactive
                  ? "border-transparent"
                  : isPast
                    ? "border-white/30 bg-white/5 text-white/50"
                    : "border-white/10 bg-inverse text-white/25",
              )}
              style={
                isActive || !interactive
                  ? { backgroundColor: `${ACCENT_ON_DARK}26`, color: ACCENT_ON_DARK }
                  : undefined
              }
            >
              <stage.icon className="h-4 w-4" strokeWidth={1.7} />
            </span>
            <div className="flex flex-col">
              <span
                className={cn(
                  "text-sm font-medium transition-colors duration-300",
                  isActive || !interactive ? "text-inverse-foreground" : isPast ? "text-white/60" : "text-white/30",
                )}
              >
                {stage.title}
              </span>
              {!interactive ? (
                <span className="text-xs leading-relaxed text-white/45">{stage.description}</span>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function StaticPipeline() {
  return (
    <section
      id="how-beforesign-thinks"
      aria-label="How BeforeSign thinks — AI pipeline"
      className="relative bg-inverse py-24 md:py-32"
    >
      <Container className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-20">
        <RevealItem variants={fadeUp} as="div">
          <PipelineHeader />
        </RevealItem>
        <RevealGroup className="flex-1">
          <RevealItem variants={fadeUp}>
            <StageNodes activeIndex={0} interactive={false} />
          </RevealItem>
        </RevealGroup>
      </Container>
    </section>
  );
}

function ScrollDrivenPipeline() {
  const sectionRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const rawIndex = useTransform(scrollYProgress, [0, 1], [0, PIPELINE_STAGES.length - 1]);
  const [activeIndex, setActiveIndex] = React.useState(0);

  React.useEffect(() => {
    return rawIndex.on("change", (v) => {
      setActiveIndex(Math.min(PIPELINE_STAGES.length - 1, Math.max(0, Math.round(v))));
    });
  }, [rawIndex]);

  const activeStage = PIPELINE_STAGES[activeIndex] ?? PIPELINE_STAGES[0]!;

  return (
    <section
      ref={sectionRef}
      id="how-beforesign-thinks"
      aria-label="How BeforeSign thinks — AI pipeline"
      className="relative bg-inverse"
      style={{ height: `${PIPELINE_STAGES.length * VH_PER_STAGE}vh` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-20">
        <Container className="flex w-full flex-col gap-12 lg:flex-row lg:items-center lg:gap-20">
          <div className="flex flex-col gap-5">
            <PipelineHeader />
            <AnimatePresence mode="wait">
              <motion.p
                key={activeStage.title}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-md text-sm leading-relaxed text-white/50"
              >
                <span className="font-semibold text-inverse-foreground">{activeStage.title}.</span>{" "}
                {activeStage.description}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="relative flex-1">
            <StageNodes activeIndex={activeIndex} lineScale={scrollYProgress} interactive />
          </div>
        </Container>
      </div>
    </section>
  );
}

export function Pipeline() {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return <StaticPipeline />;
  return <ScrollDrivenPipeline />;
}
