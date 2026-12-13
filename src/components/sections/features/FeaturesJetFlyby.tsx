import { useRef, useState } from "react";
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
  const bgOverlayRef = useRef<HTMLDivElement>(null);

  const [controlledIndex, setControlledIndex] = useState(0);
  const [navToneLight, setNavToneLight] = useState(false);

  const targetIndexRef = useRef(0);
  const currentIndexRef = useRef(0);
  const transitionLockRef = useRef(false);

  useGSAP(
    () => {
      const area = areaRef.current;
      const sloganContainer = sloganContainerRef.current;
      const line1 = line1Ref.current;
      const line2 = line2Ref.current;
      const carouselWrap = carouselWrapRef.current;
      const bgOverlay = bgOverlayRef.current;

      if (!area || !sloganContainer || !line1 || !line2 || !carouselWrap || !bgOverlay) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(sloganContainer, { opacity: 0, display: "none" });
        gsap.set(carouselWrap, { opacity: 1, scale: 1 });
        gsap.set(bgOverlay, { opacity: 1 });
        setNavToneLight(true);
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

        setTimeout(() => {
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

      // Main scroll timeline controlling the sequence inside the pinned stage
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: area,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          onUpdate: (self) => {
            const p = self.progress;

            // Header tone control: dark text when light background is active (p >= 0.30)
            const navEl = document.querySelector<HTMLElement>(".group\\/nav");
            if (navEl) {
              if (p >= 0.30 && p < 0.99) {
                navEl.dataset.tone = "light";
              } else {
                delete navEl.dataset.tone;
              }
            }
            setNavToneLight(p >= 0.30);

            // Step 5: Advance slide 1..7 driven by 7 discrete scroll steps between p=0.35 and p=0.98
            if (p < 0.35) {
              updateSlideIndex(0);
            } else if (p >= 0.98) {
              updateSlideIndex(6);
            } else {
              const slideProgress = (p - 0.35) / 0.63; // 0.0 to 1.0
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

      // 1) Slogan reveals left-to-right via gradient & opacity sweep (0.0 to 0.20)
      tl.fromTo(
        sloganContainer,
        { "--reveal-pct": "0%", opacity: 0.2 },
        { "--reveal-pct": "120%", opacity: 1, duration: 0.2, ease: "none" },
        0,
      );

      // 2) Slogan holds full screen (0.20 to 0.25)

      // 3) Slogan exits screen by the sides (0.25 to 0.32)
      tl.to(line1, { x: "-100vw", opacity: 0, duration: 0.08, ease: EASE_OUT }, 0.25);
      tl.to(line2, { x: "100vw", opacity: 0, duration: 0.08, ease: EASE_OUT }, 0.25);
      tl.to(sloganContainer, { opacity: 0, duration: 0.05 }, 0.30);

      // 4) Background shifts to soft vertical gradient from #F2F5FD to #F6F4F0 & Carousel takes over full screen (0.28 to 0.35)
      tl.fromTo(bgOverlay, { opacity: 0 }, { opacity: 1, duration: 0.07 }, 0.28);
      tl.fromTo(
        carouselWrap,
        { opacity: 0, scale: 0.92 },
        { opacity: 1, scale: 1, duration: 0.08, ease: "power2.out" },
        0.30,
      );
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      aria-label="Liquid Glass Showcase"
      data-nav-tone={navToneLight ? "light" : undefined}
      className={`relative z-[1] ${className}`}
    >
      {/* Scroll area for pinned sticky section (~700vh for 7 slides + slogan phase = 950vh) */}
      <div ref={areaRef} className="relative h-[950vh]">
        <div ref={stageRef} data-flight className="sticky top-0 h-[100vh] w-full overflow-hidden">
          {/* Light vertical gradient background overlay (#F2F5FD to #F6F4F0) */}
          <div
            ref={bgOverlayRef}
            className="absolute inset-0 z-0 bg-[linear-gradient(180deg,#F2F5FD_0%,#F6F4F0_100%)] transition-opacity duration-500 pointer-events-none"
            style={{ opacity: 0 }}
          />

          {/* Step 1 & 2 & 3: Centered Grand Slogan in Dark Navy #0F1B2F */}
          <div
            ref={sloganContainerRef}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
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

          {/* Step 4 & 5: Liquid Glass Carousel taking full place */}
          <div
            ref={carouselWrapRef}
            aria-hidden="false"
            className="absolute inset-0 z-20 flex h-full w-full items-center justify-center will-change-transform"
            style={{ opacity: 0 }}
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
