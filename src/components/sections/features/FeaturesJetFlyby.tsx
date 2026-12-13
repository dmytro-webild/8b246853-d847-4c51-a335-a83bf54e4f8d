import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";

gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);
const EASE_OUT = CustomEase.create("aviation-out", "0.25,1,0.5,1");

type Spec = { label: string; value: string };

type FeaturesJetFlybyProps = {
  sloganLine1?: string;
  sloganLine2?: string;
  titleStart?: string;
  titleEnd?: string;
  subtitle?: string;
  specs?: Spec[];
  cloudsSrc?: string;
  className?: string;
};

export default function FeaturesJetFlyby({
  sloganLine1,
  sloganLine2,
  titleStart,
  titleEnd,
  className = "",
}: FeaturesJetFlybyProps) {
  const line1Text = sloganLine1 || titleStart || "ENGINEERED FOR";
  const line2Text = sloganLine2 || titleEnd || "UNLIMITED HORIZONS";
  const rootRef = useRef<HTMLElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sloganContainerRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const carouselWrapRef = useRef<HTMLDivElement>(null);

  const [controlledIndex, setControlledIndex] = useState(0);

  const targetIndexRef = useRef(0);
  const currentIndexRef = useRef(0);
  const transitionLockRef = useRef(false);
  const stepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useGSAP(
    () => {
      const area = areaRef.current;
      const sloganContainer = sloganContainerRef.current;
      const line1 = line1Ref.current;
      const line2 = line2Ref.current;
      const carouselWrap = carouselWrapRef.current;

      if (!area || !sloganContainer || !line1 || !line2 || !carouselWrap) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(sloganContainer, { opacity: 0, display: "none" });
        gsap.set(carouselWrap, { opacity: 1, scale: 1 });
        return;
      }

      const stepTransition = () => {
        const target = targetIndexRef.current;
        const current = currentIndexRef.current;

        if (target === current) return;

        const next = target > current ? current + 1 : current - 1;
        currentIndexRef.current = next;
        setControlledIndex(next);
        transitionLockRef.current = true;

        if (stepTimerRef.current) clearTimeout(stepTimerRef.current);
        stepTimerRef.current = setTimeout(() => {
          transitionLockRef.current = false;
          if (targetIndexRef.current !== currentIndexRef.current) {
            stepTransition();
          }
        }, 600);
      };

      const updateSlideIndex = (targetIdx: number) => {
        targetIndexRef.current = targetIdx;
        if (!transitionLockRef.current) {
          stepTransition();
        }
      };

      // Scroll timeline:
      // 0.00 - 0.14: Slogan reveal left-to-right
      // 0.14 - 0.17: Slogan hold
      // 0.17 - 0.23: Slogan exits left & right
      // 0.23 - 0.30: Phase A - Carousel fades in to 100% opacity over solid cream #F6F4F0 background (Stays strictly on slide 1)
      // 0.30 - 0.95: Phase B - Carousel is 100% opaque. Scrolling advances slide 1 -> 7 (each step ~1vh scroll)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: area,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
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
          onUpdate: (self) => {
            const navEl = document.querySelector<HTMLElement>(".group\\/nav");
            if (navEl) {
              if (self.isActive) {
                navEl.dataset.tone = "light";
              } else {
                delete navEl.dataset.tone;
              }
            }

            const p = self.progress;

            // Phase A (p < 0.30): carousel stays on slide 1 (index 0)
            // Phase B (p >= 0.30): carousel is 100% opaque, scroll moves slides 1..7 (index 0..6)
            if (p < 0.30) {
              updateSlideIndex(0);
            } else if (p >= 0.95) {
              updateSlideIndex(6);
            } else {
              const slideProgress = (p - 0.30) / 0.65; // 0.0 to 1.0 across Phase B
              const idx = Math.min(6, Math.max(0, Math.floor(slideProgress * 7)));
              updateSlideIndex(idx);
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
        },
      });

      // 1) Slogan reveals left-to-right (0.0 to 0.14)
      tl.fromTo(
        sloganContainer,
        { "--reveal-pct": "0%", opacity: 0.2 },
        { "--reveal-pct": "120%", opacity: 1, duration: 0.14, ease: "none" },
        0,
      );

      // 2) Slogan exits screen (0.17 to 0.23)
      tl.to(line1, { x: "-100vw", opacity: 0, duration: 0.06, ease: EASE_OUT }, 0.17);
      tl.to(line2, { x: "100vw", opacity: 0, duration: 0.06, ease: EASE_OUT }, 0.17);
      tl.to(sloganContainer, { opacity: 0, duration: 0.03 }, 0.21);

      // 3) Phase A: Carousel fades in 0% -> 100% opacity over solid cream #F6F4F0 (0.23 to 0.30)
      tl.fromTo(
        carouselWrap,
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.07, ease: "power2.out" },
        0.23,
      );
    },
    { scope: rootRef },
  );

  useEffect(() => {
    return () => {
      if (stepTimerRef.current) clearTimeout(stepTimerRef.current);
    };
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Liquid Glass Showcase"
      className={`relative z-[1] bg-[#F6F4F0] ${className}`}
    >
      {/* Tall scroll container (~1000vh) for slogan + phase A fade-in + phase B 7-slide scroll */}
      <div ref={areaRef} className="relative h-[1000vh] bg-[#F6F4F0]">
        <div ref={stageRef} data-flight className="sticky top-0 h-[100vh] w-full overflow-hidden bg-[#F6F4F0]">
          {/* Slogan in Dark Navy #0F1B2F on cream #F6F4F0 */}
          <div
            ref={sloganContainerRef}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center pointer-events-none bg-[#F6F4F0]"
            style={{ "--reveal-pct": "0%" } as React.CSSProperties}
          >
            <h2 className="flex flex-col items-center gap-2 text-[length:clamp(2.5rem,8vw,6.5rem)] font-[200] leading-tight tracking-[0.05em] uppercase text-[#0F1B2F]">
              <div
                ref={line1Ref}
                className="inline-block whitespace-nowrap will-change-transform bg-[linear-gradient(90deg,#0F1B2F_0%,#0F1B2F_calc(var(--reveal-pct)-15%),color-mix(in_srgb,#0F1B2F_18%,transparent)_calc(var(--reveal-pct)+10%))] bg-clip-text text-transparent"
              >
                {line1Text}
              </div>
              <div
                ref={line2Ref}
                className="inline-block whitespace-nowrap will-change-transform bg-[linear-gradient(90deg,#0F1B2F_0%,#0F1B2F_calc(var(--reveal-pct)-15%),color-mix(in_srgb,#0F1B2F_18%,transparent)_calc(var(--reveal-pct)+10%))] bg-clip-text text-transparent"
              >
                {line2Text}
              </div>
            </h2>
          </div>

          {/* Liquid Glass Carousel */}
          <div
            ref={carouselWrapRef}
            aria-hidden="false"
            className="absolute inset-0 z-20 flex h-full w-full items-center justify-center will-change-transform bg-[#F6F4F0]"
            style={{ opacity: 0 }}
          >
            <LiquidGlassCarousel
              controlledIndex={controlledIndex}
              wheel="off"
              className="h-full w-full bg-[#F6F4F0]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
