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

export type PartnerLogoSlot = {
  id?: number | string;
  imageSrc: string;
  imageAlt: string;
};

type FeaturesJetFlybyProps = {
  titleStart?: string;
  titleEnd?: string;
  subtitle?: string;
  specs?: Spec[];
  partnerLogos?: PartnerLogoSlot[];
  cloudsSrc?: string;
  className?: string;
};

const media = "https://storage.googleapis.com/webild/default/templates/private-jets";

const DEFAULT_PARTNER_LOGOS: PartnerLogoSlot[] = [
  { id: 1, imageSrc: "https://img.b2bpic.net/free-vector/sacred-religious-shape-poster_1017-2708.jpg", imageAlt: "Sacred religious shape poster" },
  { id: 2, imageSrc: "https://img.b2bpic.net/free-vector/black-white-logo-with-black-background_698780-944.jpg", imageAlt: "A black and white logo with a black background" },
  { id: 3, imageSrc: "https://img.b2bpic.net/free-vector/line-style-simple-business-logotype-template-set_1017-51615.jpg", imageAlt: "line style simple business logotype template in set" },
  { id: 4, imageSrc: "https://img.b2bpic.net/free-vector/line-style-abstract-corporate-symbol-template-set-six_1017-53032.jpg", imageAlt: "line style abstract corporate symbol template in set of six" },
  { id: 5, imageSrc: "https://img.b2bpic.net/free-vector/modern-logo-with-hexagon-red-purple_698780-1043.jpg", imageAlt: "A modern logo with a hexagon in red and purple" },
  { id: 6, imageSrc: "https://img.b2bpic.net/free-vector/flat-design-minimal-business-card_23-2149291181.jpg", imageAlt: "Flat design minimal business card" },
  { id: 7, imageSrc: "https://img.b2bpic.net/free-vector/elegant-black-f-logo_23-2149480962.jpg", imageAlt: "Elegant black f logo" },
];

export default function FeaturesJetFlyby({
  titleStart = "Born to",
  titleEnd = "go further",
  subtitle = "The V700, ultra-long-range",
  specs = [
    { label: "Range", value: "7,750 nm" },
    { label: "High-speed cruise", value: "Mach 0.90" },
    { label: "Passengers", value: "Up to 19" },
  ],
  partnerLogos = DEFAULT_PARTNER_LOGOS,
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

  const activeLogos = partnerLogos && partnerLogos.length > 0 ? partnerLogos.slice(0, 7) : DEFAULT_PARTNER_LOGOS;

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
          <div className="absolute inset-x-[var(--gutter)] top-[15.5vh] z-0">
            <div ref={leftRef}>
              <SplitReveal text={titleStart} mode="chars" as="h2" className="text-[length:var(--text-h1)] font-[200] leading-none tracking-[0.05em] whitespace-nowrap uppercase" delay={0} show={titlesOn} />
            </div>
          </div>

          <div
            ref={jetRef}
            className="absolute top-1/2 left-1/2 z-[1] w-full max-w-5xl -translate-x-1/2 -translate-y-1/2 px-4 will-change-transform md:px-8"
          >
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 lg:gap-8">
              {activeLogos.map((logo, i) => (
                <div
                  key={logo.id ?? i}
                  className="group relative flex h-24 w-[calc(50%-0.75rem)] items-center justify-center rounded-[var(--radius-card,18px)] border border-white/10 bg-black/20 p-4 backdrop-blur-md transition-all duration-300 hover:border-white/25 hover:bg-black/30 sm:h-28 sm:w-[calc(33.333%-1rem)] lg:h-32 lg:w-[calc(25%-1.5rem)]"
                >
                  <img
                    src={localMediaSrc(logo.imageSrc)}
                    alt={logo.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="max-h-full max-w-full object-contain filter drop-shadow opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </div>
              ))}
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
            <div className="absolute inset-x-[var(--gutter)] top-[15.5vh] flex items-start justify-end">
              <div ref={rightRef} className="absolute top-[46vh] right-0">
                <SplitReveal text={titleEnd} mode="chars" as="h2" className="text-right text-[length:var(--text-h1)] font-[200] leading-none tracking-[0.05em] whitespace-nowrap uppercase" delay={0} show={titlesOn} />
              </div>
            </div>
            <div ref={botRef} className="absolute inset-x-[var(--gutter)] bottom-[7vh] flex flex-col items-start gap-[22px] md:flex-row md:items-end md:justify-between md:gap-0 pointer-events-auto">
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
