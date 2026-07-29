"use client";

import type { PointerEvent } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { viewportOnce } from "@/lib/motion";
import { FEATURES, type Feature } from "@/lib/constants/features";
import {
  RiskFeedVisual,
  ChatVisual,
  RedlineVisual,
  ChecklistVisual,
} from "@/components/sections/features/visuals";
import { cn } from "@/lib/utils";

const SPAN_CLASSES: Record<Feature["span"], string> = {
  2: "lg:col-span-2",
  3: "lg:col-span-3",
  4: "lg:col-span-4",
};

function handleSpotlight(event: PointerEvent<HTMLDivElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
}

function FeatureVisual({ visual }: { visual: Feature["visual"] }) {
  switch (visual) {
    case "risk-feed":
      return <RiskFeedVisual />;
    case "chat":
      return <ChatVisual />;
    case "redline":
      return <RedlineVisual />;
    case "checklist":
      return <ChecklistVisual />;
    default:
      return null;
  }
}

export function Features() {
  return (
    <Section id="features">
      <Container className="flex flex-col gap-16">
        <SectionHeader
          eyebrow="Capabilities"
          title="One AI reviewer. Every angle covered."
          description="BeforeSign doesn't just summarize — it actively hunts for what could hurt you, and tells you exactly what to do about it."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{
                duration: 0.45,
                ease: [0.16, 1, 0.3, 1],
                delay: (index % 3) * 0.08,
              }}
              whileHover={{ y: -3 }}
              onPointerMove={handleSpotlight}
              className={cn(
                "group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-paper p-7 transition-[border-color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-out)] hover:border-border-strong hover:shadow-md",
                SPAN_CLASSES[feature.span],
              )}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-[var(--duration-slow)] ease-[var(--ease-out)] group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(240px circle at var(--spot-x, 50%) var(--spot-y, 50%), var(--color-accent-subtle), transparent 70%)",
                }}
              />
              <div className="relative flex items-center justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-subtle text-accent transition-transform duration-[var(--duration-base)] ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:scale-105">
                  <feature.icon className="h-5 w-5" strokeWidth={1.7} />
                </span>
              </div>
              <div className="relative flex flex-col gap-1.5">
                <h3 className="text-base font-semibold text-ink">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {feature.description}
                </p>
              </div>
              {feature.visual ? (
                <div className="relative mt-auto pt-2">
                  <FeatureVisual visual={feature.visual} />
                </div>
              ) : null}
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
