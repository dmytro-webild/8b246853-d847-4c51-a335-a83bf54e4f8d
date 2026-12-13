import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";

gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);
const EASE_OUT = CustomEase.create("aviation-out", "0.25,1,0.5,1");

const clamp = (val: number, min: number, max: number) => Math.min(max, Math.max(min, val));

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

      // carouselStart = section progress at which carousel opacity reaches 1 (200vh / 900vh)
      const carouselStart = 2 / 9;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: area,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          onUpdate: (self) => {
            const sectionProgress = self.progress;

            // Header tone control: dark text when light background is active
            const navEl = document.querySelector<HTMLElement>(".group\\/nav");
            if (navEl) {
              if (sectionProgress >= carouselStart * 0.8 && sectionProgress <= 1.0) {
                navEl.dataset.tone = "light";
              } else {
                delete navEl.dataset.tone;
              }
            }
            setNavToneLight(sectionProgress >= carouselStart * 0.8);

            // Active carousel slide calculation:
            // Lock slide index to slide 1 (index 0) until carousel opacity reaches 1 (carouselStart).
            // Formula:
            // carouselStart = section progress at full opacity;
            // slideProgress = clamp((sectionProgress - carouselStart) / (1 - carouselStart), 0, 1);
            // activeSlide = min(6, floor(slideProgress * 7))
            const slideProgress = clamp((sectionProgress - carouselStart) / (1 - carouselStart), 0, 1);
            const activeSlide = sectionProgress < carouselStart ? 0 : Math.min(6, Math.floor(slideProgress * 7));
            setControlledIndex(activeSlide);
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

      const fadeDuration = carouselStart - 0.18;

      // 1) Slogan reveals left-to-right via gradient & opacity sweep (0.0 to 0.14)
      tl.fromTo(
        sloganContainer,
        { "--reveal-pct": "0%", opacity: 0.2 },
        { "--reveal-pct": "120%", opacity: 1, duration: 0.14, ease: "none" },
        0,
      );

      // 2) Slogan holds full screen (0.14 to 0.17)

      // 3) Slogan exits screen by the sides (0.17 to carouselStart)
      tl.to(line1, { x: "-100vw", opacity: 0, duration: carouselStart - 0.17, ease: EASE_OUT }, 0.17);
      tl.to(line2, { x: "100vw", opacity: 0, duration: carouselStart - 0.17, ease: EASE_OUT }, 0.17);
      tl.to(sloganContainer, { opacity: 0, duration: carouselStart - 0.19 }, 0.19);

      // 4) Background shifts to soft vertical gradient from #F2F5FD to #F6F4F0 & Carousel takes over full screen (0.18 to carouselStart)
      tl.fromTo(bgOverlay, { opacity: 0 }, { opacity: 1, duration: fadeDuration }, 0.18);
      tl.fromTo(
        carouselWrap,
        { opacity: 0, scale: 0.92 },
        { opacity: 1, scale: 1, duration: fadeDuration, ease: "power2.out" },
        0.18,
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
      {/* Scroll area for pinned sticky section (200vh slogan+fade phase + 700vh slide phase = 900vh scroll + 100vh viewport = 1000vh) */}
      <div ref={areaRef} className="relative h-[1000vh]">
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
