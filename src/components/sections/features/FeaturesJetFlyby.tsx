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

export type Partner = {
  name: string;
  subtitle: string;
  category?: string;
  icon?: React.ReactNode;
};

type Spec = { label: string; value: string };

type FeaturesJetFlybyProps = {
  titleStart?: string;
  titleEnd?: string;
  subtitle?: string;
  specs?: Spec[];
  partners?: Partner[];
  imageSrc?: string;
  imageAlt?: string;
  blurImageSrc?: string;
  cloudsSrc?: string;
  className?: string;
};

const DEFAULT_PARTNERS: Partner[] = [
  {
    name: "SCHL / CMHC",
    subtitle: "Programmes APE & MLI Select",
    category: "Institutionnel",
    icon: (
      <svg className="w-6 h-6 md:w-7 md:h-7 text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 21h18M3 10l9-7 9 7v11H3V10z" />
        <path d="M9 14h6v7H9z" />
      </svg>
    ),
  },
  {
    name: "Desjardins",
    subtitle: "Financement Commercial",
    category: "Bancaire",
    icon: (
      <svg className="w-6 h-6 md:w-7 md:h-7 text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    name: "Hydro-Québec",
    subtitle: "Subventions ÉcoÉnergie",
    category: "Énergie",
    icon: (
      <svg className="w-6 h-6 md:w-7 md:h-7 text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    name: "Énergir",
    subtitle: "Transition & Décarbonation",
    category: "Énergie",
    icon: (
      <svg className="w-6 h-6 md:w-7 md:h-7 text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    name: "Banque Nationale",
    subtitle: "Crédit & Capital Immobilier",
    category: "Bancaire",
    icon: (
      <svg className="w-6 h-6 md:w-7 md:h-7 text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    name: "Fonds FTQ",
    subtitle: "Investissement Durable",
    category: "Fonds",
    icon: (
      <svg className="w-6 h-6 md:w-7 md:h-7 text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M12 8v8M8 12h8" />
      </svg>
    ),
  },
  {
    name: "BMO Commercial",
    subtitle: "Gestion d'Actifs Immobilier",
    category: "Bancaire",
    icon: (
      <svg className="w-6 h-6 md:w-7 md:h-7 text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 1 9 9M3 12a9 9 0 0 1 9-9" />
        <path d="M12 8l2.5 5h-5L12 8z" />
      </svg>
    ),
  },
];

const media = "https://storage.googleapis.com/webild/default/templates/private-jets";
const GLINT = "linear-gradient(100deg, color-mix(in srgb, var(--deep-foreground) 0%, transparent) 0%, color-mix(in srgb, var(--deep-foreground) 4%, transparent) 22%, color-mix(in srgb, var(--deep-foreground) 16%, transparent) 38%, color-mix(in srgb, var(--deep-foreground) 28%, transparent) 50%, color-mix(in srgb, var(--deep-foreground) 16%, transparent) 62%, color-mix(in srgb, var(--deep-foreground) 4%, transparent) 78%, color-mix(in srgb, var(--deep-foreground) 0%, transparent) 100%)";
const FLARE = "radial-gradient(40% 32% at 18% 22%, color-mix(in srgb, var(--deep-foreground) 90%, transparent), color-mix(in srgb, color-mix(in srgb, var(--shade) 40%, var(--deep-foreground)) 35%, transparent) 45%, transparent 75%), radial-gradient(120% 90% at 20% 20%, color-mix(in srgb, color-mix(in srgb, var(--shade) 25%, var(--deep-foreground)) 35%, transparent), transparent 60%)";

export default function FeaturesJetFlyby({
  titleStart = "ILS NOUS FONT",
  titleEnd = "CONFIANCE.",
  subtitle = "Partenaires stratégiques en valorisation énergétique et immobilière",
  partners = DEFAULT_PARTNERS,
  imageSrc = `${media}/jet.webp`,
  imageAlt = "Partenaires SUBCO Immobilier",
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

          <div className="absolute inset-0 z-[3] px-[var(--gutter)] flex flex-col justify-between py-[6vh] pointer-events-none">
            <div className="w-full flex items-start justify-end pointer-events-auto">
              <div ref={rightRef} className="pt-[6vh]">
                <SplitReveal text={titleEnd} mode="chars" as="h2" className="text-right text-[length:var(--text-h1)] font-[200] leading-none tracking-[0.05em] whitespace-nowrap uppercase text-white" delay={0} show={titlesOn} />
              </div>
            </div>

            <div ref={botRef} className="w-full pointer-events-auto flex flex-col gap-4 md:gap-5 max-w-7xl mx-auto pb-4">
              <BlurReveal y={0} blurAmount={14} duration={1} ease={EASE_OUT} show={botOn} className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <span className="text-xs font-mono uppercase tracking-[0.25em] text-sky-400">Réseau d'excellence</span>
                  <h3 className="text-lg md:text-xl font-light tracking-wide text-white uppercase mt-1">
                    {subtitle}
                  </h3>
                </div>
                <p className="text-xs md:text-sm text-white/70 max-w-md">
                  7 institutions majeures qui accompagnent SUBCO dans l'optimisation éco-énergétique et la valorisation du patrimoine immobilier.
                </p>
              </BlurReveal>

              <BlurReveal y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.1} show={botOn} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
                {partners.map((partner, i) => (
                  <div
                    key={i}
                    className="group relative bg-black/50 backdrop-blur-md border border-white/10 hover:border-sky-400/50 hover:bg-sky-950/40 transition-all duration-300 rounded-xl p-3.5 flex flex-col items-center justify-between text-center gap-2 min-h-[120px] shadow-lg"
                  >
                    <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400 group-hover:bg-sky-500/20 group-hover:scale-110 transition-all duration-300">
                      {partner.icon}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white tracking-wide uppercase">{partner.name}</h4>
                      <p className="text-[10px] text-white/60 tracking-tight leading-tight mt-0.5">{partner.subtitle}</p>
                    </div>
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
