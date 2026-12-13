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

export type PrincipalSuiteSlot = {
  number?: string;
  note?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  features?: string[];
};

type FeaturesJetFlybyProps = {
  titleStart?: string;
  titleEnd?: string;
  subtitle?: string;
  specs?: Spec[];
  principalSuite?: PrincipalSuiteSlot;
  cloudsSrc?: string;
  className?: string;
};

const media = "https://storage.googleapis.com/webild/default/templates/private-jets";

const DEFAULT_PRINCIPAL_SUITE: PrincipalSuiteSlot = {
  number: "04",
  note: "Sleeps 2",
  title: "Principale Suite",
  subtitle: "Private Stateroom with En-Suite Shower",
  description: "A private stateroom at the rear with a full bed and its own shower, so you land rested.",
  imageSrc: `${media}/zone-suite.webp`,
  imageAlt: "The principal stateroom with a made bed and a stone shower beyond",
  features: ["Private Stateroom", "Full Bed", "En-Suite Shower"],
};

export default function FeaturesJetFlyby({
  titleStart = "Born to",
  titleEnd = "go further",
  subtitle = "The V700, ultra-long-range",
  specs = [
    { label: "Range", value: "7,750 nm" },
    { label: "High-speed cruise", value: "Mach 0.90" },
    { label: "Passengers", value: "Up to 19" },
  ],
  principalSuite = DEFAULT_PRINCIPAL_SUITE,
  cloudsSrc = `${media}/clouds-soft.webp`,
  className = "",
}: FeaturesJetFlybyProps) {
  const rootRef = useRef<HTMLElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const jetRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<HTMLDivElement>(null);
  const fgListRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const botRef = useRef<HTMLDivElement>(null);
  const titlesOn = useInView(rootRef, { once: true, margin: "0px 0px -65% 0px" });
  const botOn = useInView(rootRef, { once: true, margin: "0px 0px -80% 0px" });
  const subLines = subtitle.split(/(?<=,)\s+/);

  const suite = { ...DEFAULT_PRINCIPAL_SUITE, ...principalSuite };

  useGSAP(
    () => {
      const els = [areaRef, stageRef, jetRef, fgRef, fgListRef, leftRef, rightRef, botRef].map((r) => r.current);
      if (els.some((el) => !el)) return;
      const [area, stage, jet, fg, fgList, left, right, bot] = els as HTMLElement[];

      ScrollTrigger.create({
        trigger: area,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          fgList.style.animationPlayState = self.isActive ? "" : "paused";
        },
      });

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(jet, { opacity: 1, scale: 1 });
        return;
      }

      gsap
        .timeline({ scrollTrigger: { trigger: area, start: "top top", end: "bottom bottom", scrub: true } })
        .fromTo(jet, { opacity: 0, scale: 0.8, y: "15vh" }, { opacity: 1, scale: 1, y: "0vh", ease: "power2.out", duration: 0.35 }, 0)
        .to(jet, { opacity: 0.95, scale: 1.03, ease: "none", duration: 0.3 }, 0.35)
        .to(stage, { keyframes: { x: [0, -2, 2, -1, 0], y: [0, 1, -1, 0] }, ease: "none", duration: 0.12 }, 0.76)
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
          <div className="absolute inset-x-[var(--gutter)] top-[12vh] sm:top-[14vh] z-0 pointer-events-none">
            <div ref={leftRef}>
              <SplitReveal text={titleStart} mode="chars" as="h2" className="text-[length:var(--text-h1)] font-[200] leading-none tracking-[0.05em] whitespace-nowrap uppercase" delay={0} show={titlesOn} />
            </div>
          </div>

          <div
            ref={jetRef}
            className="absolute top-[42vh] sm:top-[44vh] left-1/2 z-[1] w-full max-w-5xl -translate-x-1/2 -translate-y-1/2 px-4 will-change-transform md:px-8 pointer-events-auto"
          >
            <div className="relative mx-auto flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-12 p-2 sm:p-4">
              <div className="group relative w-full max-w-sm sm:max-w-md lg:max-w-lg aspect-[4/3] rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.5)] border border-white/20 transition-transform duration-500 hover:scale-[1.02]">
                <img
                  src={localMediaSrc(suite.imageSrc)}
                  alt={suite.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
              </div>

              <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-md gap-3 sm:gap-4">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-mono tracking-widest text-white/90 backdrop-blur-md uppercase">
                    {suite.number} · {suite.note}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-[200] tracking-[0.06em] text-white uppercase drop-shadow-lg leading-tight">
                  {suite.title}
                </h3>

                <p className="text-sm sm:text-base text-white/85 leading-relaxed font-light drop-shadow max-w-sm">
                  {suite.description}
                </p>

                {suite.features && suite.features.length > 0 && (
                  <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-1">
                    {suite.features.map((feat, idx) => (
                      <span
                        key={idx}
                        className="rounded-full border border-white/15 bg-black/15 px-3 py-0.5 text-[11px] uppercase tracking-wider text-white/75 backdrop-blur-sm"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div ref={fgRef} aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[-12vh] z-[2] h-[70vh] will-change-transform">
            <div ref={fgListRef} style={{ "--run": "18s" } as CSSProperties} className="aviation-drift absolute flex h-full">
              {[0, 1].map((i) => (
                <img key={i} src={localMediaSrc(cloudsSrc)} alt="" loading="lazy" decoding="async" className="h-full w-auto flex-none opacity-55" />
              ))}
            </div>
          </div>

          <div className="absolute inset-0 z-[3] px-[var(--gutter)] pointer-events-none">
            <div ref={rightRef} className="absolute top-[66vh] sm:top-[68vh] md:top-[70vh] right-[var(--gutter)]">
              <SplitReveal text={titleEnd} mode="chars" as="h2" className="text-right text-[length:var(--text-h1)] font-[200] leading-none tracking-[0.05em] whitespace-nowrap uppercase" delay={0} show={titlesOn} />
            </div>
            <div ref={botRef} className="absolute inset-x-[var(--gutter)] bottom-[4vh] sm:bottom-[6vh] flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between md:gap-0 pointer-events-auto">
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
