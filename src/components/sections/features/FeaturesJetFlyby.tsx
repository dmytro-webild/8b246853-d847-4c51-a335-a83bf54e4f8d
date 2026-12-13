import { useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";
import { useInView } from "motion/react";
import BlurReveal from "@/components/kit/BlurReveal";
import SplitReveal, { EASE_OUT } from "@/components/kit/SplitReveal";
import { localMediaSrc } from "@/components/kit/mediaSrc";

gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);
const IN = CustomEase.create("aviation-in", "0.5,0,0.75,0");

type Spec = { label: string; value: string };

type FeaturesJetFlybyProps = {
  titleStart?: string;
  titleEnd?: string;
  subtitle?: string;
  specs?: Spec[];
  imageSrc?: string;
  imageAlt?: string;
  blurImageSrc?: string;
  cloudsSrc?: string;
  className?: string;
};

const media = "https://storage.googleapis.com/webild/default/templates/private-jets";
const GLINT = "linear-gradient(100deg, color-mix(in srgb, var(--deep-foreground) 0%, transparent) 0%, color-mix(in srgb, var(--deep-foreground) 4%, transparent) 22%, color-mix(in srgb, var(--deep-foreground) 16%, transparent) 38%, color-mix(in srgb, var(--deep-foreground) 28%, transparent) 50%, color-mix(in srgb, var(--deep-foreground) 16%, transparent) 62%, color-mix(in srgb, var(--deep-foreground) 4%, transparent) 78%, color-mix(in srgb, var(--deep-foreground) 0%, transparent) 100%)";
const FLARE = "radial-gradient(40% 32% at 18% 22%, color-mix(in srgb, var(--deep-foreground) 90%, transparent), color-mix(in srgb, color-mix(in srgb, var(--shade) 40%, var(--deep-foreground)) 35%, transparent) 45%, transparent 75%), radial-gradient(120% 90% at 20% 20%, color-mix(in srgb, color-mix(in srgb, var(--shade) 25%, var(--deep-foreground)) 35%, transparent), transparent 60%)";

export default function FeaturesJetFlyby({
  titleStart = "Born to",
  titleEnd = "go further",
  subtitle = "The V700, ultra-long-range",
  specs = [
    { label: "Range", value: "7,750 nm" },
    { label: "High-speed cruise", value: "Mach 0.90" },
    { label: "Passengers", value: "Up to 19" },
  ],
  imageSrc = `${media}/jet.webp`,
  imageAlt = "Altavento V700 in flight",
  blurImageSrc = `${media}/jet-blur.webp`,
  cloudsSrc = `${media}/clouds-soft.webp`,
  className = "",
}: FeaturesJetFlybyProps) {
  const rootRef = useRef<HTMLElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const jetRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const blurRef = useRef<HTMLImageElement>(null);
  const glintRef = useRef<HTMLDivElement>(null);
  const flareRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<HTMLDivElement>(null);
  const fgListRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const botRef = useRef<HTMLDivElement>(null);
  const titlesOn = useInView(rootRef, { once: true, margin: "0px 0px -65% 0px" });
  const botOn = useInView(rootRef, { once: true, margin: "0px 0px -80% 0px" });
  const subLines = subtitle.split(/(?<=,)\s+/);
  const jetMask = `url("${localMediaSrc(imageSrc)}") center / 100% 100% no-repeat`;

  useGSAP(
    () => {
      const els = [areaRef, stageRef, jetRef, imgRef, blurRef, glintRef, flareRef, fgRef, fgListRef, leftRef, rightRef, botRef].map((r) => r.current);
      if (els.some((el) => !el)) return;
      const [area, stage, jet, img, blur, glint, flare, fg, fgList, left, right, bot] = els as HTMLElement[];

      ScrollTrigger.create({
        trigger: area,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          fgList.style.animationPlayState = self.isActive ? "" : "paused";
        },
      });

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(jet, { x: "1vw", y: "3vh", scale: 0.94, rotate: -2.5 });
        return;
      }

      gsap
        .timeline({ scrollTrigger: { trigger: area, start: "top top", end: "bottom bottom", scrub: true } })
        .fromTo(jet, { x: "22vw", y: "46vh", scale: 0.1, rotate: 7 }, { x: "1vw", y: "3vh", scale: 0.94, rotate: -2.5, ease: "power3.out", duration: 0.32 }, 0)
        .fromTo(img, { opacity: 0 }, { opacity: 1, ease: "power1.out", duration: 0.12 }, 0.02)
        .to(jet, { x: "-2vw", y: "1vh", scale: 1.04, rotate: -4, ease: "none", duration: 0.3 }, 0.32)
        .fromTo(glint, { xPercent: -100 }, { xPercent: 150, ease: "sine.inOut", duration: 0.26 }, 0.34)
        .to(jet, { x: "-175vw", y: "-85vh", scale: 2.6, rotate: -12, ease: "power3.in", duration: 0.38 }, 0.62)
        .to(blur, { opacity: 1, ease: "power2.in", duration: 0.14 }, 0.66)
        .to(img, { opacity: 0, ease: "power2.in", duration: 0.12 }, 0.72)
        .to(flare, { keyframes: { opacity: [0, 0.65, 0] }, ease: "none", duration: 0.16 }, 0.72)
        .to(stage, { keyframes: { x: [0, -7, 5, -4, 2, 0], y: [0, 4, -5, 3, -1, 0] }, ease: "none", duration: 0.12 }, 0.76)
        .fromTo(fg, { y: "40vh" }, { y: "-25vh", ease: "none", duration: 1 }, 0)
        .to(left, { x: "-50vw", ease: IN, duration: 0.3 }, 0.7)
        .to(right, { x: "50vw", ease: IN, duration: 0.3 }, 0.7)
        .to(bot, { opacity: 0, y: "4vh", ease: IN, duration: 0.2 }, 0.75);
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} aria-label={`${titleStart} ${titleEnd}`} className={`relative z-[1] ${className}`}>
      <div ref={areaRef} className="relative h-[400vh]">
        <div ref={stageRef} data-flight className="sticky top-0 h-[100vh] overflow-hidden">
          <div className="absolute inset-x-[var(--gutter)] top-[15.5vh] z-0">
            <div ref={leftRef}>
              <SplitReveal text={titleStart} mode="chars" as="h2" className="text-[length:var(--text-h1)] font-[200] leading-none tracking-[0.05em] whitespace-nowrap uppercase" delay={0} show={titlesOn} />
            </div>
          </div>

          <div
            ref={jetRef}
            style={{ margin: "calc(var(--jw) * -0.1728) 0 0 calc(var(--jw) / -2)" } as CSSProperties}
            className="absolute top-1/2 left-1/2 z-[1] w-[var(--jw)] [--jw:104vw] will-change-transform md:[--jw:78vw]"
          >
            <img
              ref={imgRef}
              src={localMediaSrc(imageSrc)}
              alt={imageAlt}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full drop-shadow-[0_3vw_4vw_color-mix(in_srgb,var(--sky-7)_25%,transparent)]"
            />
            <img ref={blurRef} src={localMediaSrc(blurImageSrc)} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full opacity-0" />
            <div aria-hidden="true" style={{ mask: jetMask, WebkitMask: jetMask }} className="pointer-events-none absolute inset-0 overflow-hidden">
              <div ref={glintRef} style={{ backgroundImage: GLINT, transform: "translateX(-100%)" }} className="absolute top-[-20%] bottom-[-20%] left-0 w-[70%] mix-blend-screen will-change-transform" />
            </div>
          </div>

          <div ref={fgRef} aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[-12vh] z-[2] h-[70vh] will-change-transform">
            <div ref={fgListRef} style={{ "--run": "18s" } as CSSProperties} className="aviation-drift absolute flex h-full">
              {[0, 1].map((i) => (
                <img key={i} src={localMediaSrc(cloudsSrc)} alt="" loading="lazy" decoding="async" className="h-full w-auto flex-none opacity-55" />
              ))}
            </div>
          </div>

          <div ref={flareRef} aria-hidden="true" style={{ backgroundImage: FLARE }} className="pointer-events-none absolute inset-0 z-[2] opacity-0" />

          <div className="absolute inset-0 z-[3] px-[var(--gutter)]">
            <div className="absolute inset-x-[var(--gutter)] top-[15.5vh] flex items-start justify-end">
              <div ref={rightRef} className="absolute top-[46vh] right-0">
                <SplitReveal text={titleEnd} mode="chars" as="h2" className="text-right text-[length:var(--text-h1)] font-[200] leading-none tracking-[0.05em] whitespace-nowrap uppercase" delay={0} show={titlesOn} />
              </div>
            </div>
            <div ref={botRef} className="absolute inset-x-[var(--gutter)] bottom-[7vh] flex flex-col items-start gap-[22px] md:flex-row md:items-end md:justify-between md:gap-0">
              <BlurReveal as="h3" y={0} blurAmount={14} duration={1} ease={EASE_OUT} show={botOn} className="text-[length:var(--text-body-lg)] leading-[1.5] tracking-[var(--lead-tracking)] uppercase">
                {subLines.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </BlurReveal>
              <BlurReveal y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.1} show={botOn} className="grid grid-cols-2 gap-x-[28px] gap-y-[18px] md:flex md:gap-[clamp(24px,4vw,64px)]">
                {specs.map((spec) => (
                  <div key={spec.label} className="flex flex-col gap-2">
                    <p className="text-[length:var(--text-label)] tracking-[0.3em] text-soft uppercase">{spec.label}</p>
                    <p className="text-[length:var(--text-body-lg)] leading-[1.5] tracking-[var(--lead-tracking)] uppercase">{spec.value}</p>
                  </div>
                ))}
              </BlurReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
