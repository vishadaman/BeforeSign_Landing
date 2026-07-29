import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { TrustStrip } from "@/components/sections/trust-strip";
import { Problem } from "@/components/sections/problem";
import { Solution } from "@/components/sections/solution";
import { Pipeline } from "@/components/sections/pipeline";
import { Features } from "@/components/sections/features";
import { BeforeAfter } from "@/components/sections/before-after";
import { UseCases } from "@/components/sections/use-cases";
import { InteractiveDemo } from "@/components/sections/interactive-demo";
import { Security } from "@/components/sections/security";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/json-ld";

export default function Home() {
  return (
    <>
      <JsonLd />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-paper"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <TrustStrip />
        <Problem />
        <Solution />
        <Pipeline />
        <Features />
        <BeforeAfter />
        <UseCases />
        <InteractiveDemo />
        <Security />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
