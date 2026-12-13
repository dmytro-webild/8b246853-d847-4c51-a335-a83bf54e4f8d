import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function FeaturesLiquidCarousel({ className = "" }: { className?: string }) {
  const rootRef = useRef<HTMLElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const [controlledIndex, setControlledIndex] = useState(0);

  const targetIndexRef = useRef(0);
  const currentIndexRef = useRef(0);
  const transitionLockRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  useGSAP(
    () => {
      const area = areaRef.current;
      if (!area) return;

      const stepTransition = () => {
        const target = targetIndexRef.current;
        const current = currentIndexRef.current;

        if (target === current) return;

        if (timerRef.current !== null) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }

        const next = target > current ? current + 1 : current - 1;
        currentIndexRef.current = next;
        setControlledIndex(next);
        transitionLockRef.current = true;

        timerRef.current = window.setTimeout(() => {
          transitionLockRef.current = false;
          timerRef.current = null;
          if (targetIndexRef.current !== currentIndexRef.current) {
            stepTransition();
          }
        }, 800);
      };

      const updateSlideIndex = (targetIdx: number) => {
        targetIndexRef.current = targetIdx;
        if (!transitionLockRef.current) {
          stepTransition();
        }
      };

      ScrollTrigger.create({
        trigger: area,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;

          // Compute slide target (0 to 6) mapped to 7 equal steps across section scroll progress
          const slideIdx = Math.min(6, Math.max(0, Math.floor(p * 7)));
          updateSlideIndex(slideIdx);

          // Maintain header light tone (dark navy text) while section is active
          const navEl = document.querySelector<HTMLElement>(".group\\/nav");
          if (navEl) {
            if (p >= 0 && p <= 1) {
              navEl.dataset.tone = "light";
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

      return () => {
        if (timerRef.current !== null) {
          clearTimeout(timerRef.current);
        }
      };
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      aria-label="Aircraft & Interior Carousel"
      data-nav-tone="light"
      className={`relative z-[1] bg-[#F6F4F0] text-[#0F1B2F] ${className}`}
    >
      <div ref={areaRef} className="relative h-[900vh] bg-[#F6F4F0]">
        <div className="sticky top-0 h-[100vh] w-full overflow-hidden bg-[#F6F4F0] flex items-center justify-center">
          <LiquidGlassCarousel
            controlledIndex={controlledIndex}
            wheel="off"
            className="h-full w-full bg-[#F6F4F0]"
          />
        </div>
      </div>
    </section>
  );
}
