import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const clamp = (val: number, min: number, max: number) => Math.min(max, Math.max(min, val));

type FeaturesLiquidGlassCarouselProps = {
  className?: string;
};

export default function FeaturesLiquidGlassCarousel({
  className = "",
}: FeaturesLiquidGlassCarouselProps) {
  const rootRef = useRef<HTMLElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const [controlledIndex, setControlledIndex] = useState(0);

  useGSAP(
    () => {
      const area = areaRef.current;
      if (!area) return;

      ScrollTrigger.create({
        trigger: area,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        onUpdate: (self) => {
          const sectionProgress = self.progress;

          // Header tone control: dark text on light cream background (#F6F4F0)
          const navEl = document.querySelector<HTMLElement>(".group\\/nav");
          if (navEl) {
            if (sectionProgress >= 0 && sectionProgress <= 1.0) {
              navEl.dataset.tone = "light";
            }
          }

          // Active carousel slide calculation: 7 equal scroll segments across section
          const slideProgress = clamp(sectionProgress, 0, 0.999);
          const activeSlide = Math.min(6, Math.floor(slideProgress * 7));
          setControlledIndex(activeSlide);
        },
        onToggle: (self) => {
          const navEl = document.querySelector<HTMLElement>(".group\\/nav");
          if (navEl) {
            if (self.isActive) {
              navEl.dataset.tone = "light";
            } else {
              delete navEl.dataset.tone;
            }
          }
        },
        onLeave: () => {
          const navEl = document.querySelector<HTMLElement>(".group\\/nav");
          if (navEl) delete navEl.dataset.tone;
        },
        onLeaveBack: () => {
          const navEl = document.querySelector<HTMLElement>(".group\\/nav");
          if (navEl) delete navEl.dataset.tone;
        },
      });
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      aria-label="Liquid Glass Lens Carousel"
      data-nav-tone="light"
      className={`relative z-[1] bg-[#F6F4F0] ${className}`}
    >
      {/* Scroll area for pinned sticky carousel section (700vh scroll height for 7 slides + 100vh viewport = 800vh) */}
      <div ref={areaRef} className="relative h-[800vh] bg-[#F6F4F0]">
        <div className="sticky top-0 h-[100vh] w-full overflow-hidden bg-[#F6F4F0]">
          <div
            aria-hidden="false"
            className="absolute inset-0 z-20 flex h-full w-full items-center justify-center opacity-100 bg-[#F6F4F0]"
          >
            <LiquidGlassCarousel
              controlledIndex={controlledIndex}
              className="h-full w-full bg-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
