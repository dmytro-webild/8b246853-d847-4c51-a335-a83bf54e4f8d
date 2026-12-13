import { useRef, useState, useEffect, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";
import { useInView } from "motion/react";
import BlurReveal from "@/components/kit/BlurReveal";
import SplitReveal, { EASE_OUT } from "@/components/kit/SplitReveal";

gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);
const IN = CustomEase.create("subco-in", "0.5,0,0.75,0");

type Spec = { label: string; value: string };

type FeaturesJetFlybyProps = {
  titleStart?: string;
  titleEnd?: string;
  subtitle?: string;
  specs?: Spec[];
  className?: string;
  // Deprecated props kept for component interface backward compatibility
  imageSrc?: string;
  imageAlt?: string;
  blurImageSrc?: string;
  cloudsSrc?: string;
};

type PartnerLogo = {
  id: string;
  name: string;
  category: string;
  tagline: string;
  initials: string;
  accent: string;
  pos: {
    x: number; // % offset from center
    y: number; // % offset from center
    z: number; // px depth
    rx: number; // deg
    ry: number; // deg
    rz: number; // deg
    scale: number;
  };
  parallaxFactor: number;
  svgIcon: React.ReactNode;
};

const PARTNERS: PartnerLogo[] = [
  {
    id: "maplestone",
    name: "MAPLESTONE",
    category: "Real Estate Investment",
    tagline: "Rooted here. Built to last.",
    initials: "M",
    accent: "#2ae8a8",
    pos: { x: -26, y: -22, z: 140, rx: 8, ry: -14, rz: -3, scale: 1.05 },
    parallaxFactor: 1.35,
    svgIcon: (
      <svg className="w-8 h-8" viewBox="0 0 40 40" fill="none">
        <path d="M20 4L32 16L26 34H14L8 16L20 4Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M20 4V34M14 16L26 16M8 16L20 24L32 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "swiss-prime",
    name: "SWISS PRIME SITE",
    category: "Fonds Immobilier",
    tagline: "Leader Suisse de l'Investissement",
    initials: "SPS",
    accent: "#e2c488",
    pos: { x: 22, y: -28, z: -60, rx: -6, ry: 12, rz: 4, scale: 0.95 },
    parallaxFactor: 0.8,
    svgIcon: (
      <svg className="w-8 h-8" viewBox="0 0 40 40" fill="none">
        <rect x="8" y="8" width="24" height="24" rx="3" stroke="currentColor" strokeWidth="2" />
        <path d="M8 20H32M20 8V32M14 14L26 26" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "psp-property",
    name: "PSP SWISS PROPERTY",
    category: "Patrimoine Immobilier",
    tagline: "Immeubles Tertiaires & Résidentiels",
    initials: "PSP",
    accent: "#a8e6cf",
    pos: { x: -35, y: 4, z: -160, rx: 12, ry: -8, rz: -5, scale: 0.88 },
    parallaxFactor: 0.65,
    svgIcon: (
      <svg className="w-8 h-8" viewBox="0 0 40 40" fill="none">
        <path d="M10 32V14L20 6L30 14V32H10Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M16 20H24V32H16V20Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: "subco-capital",
    name: "SUBCO VALORISATION",
    category: "Optimisation & Clé en Main",
    tagline: "Efficacité Énergétique & Subventions",
    initials: "SUBCO",
    accent: "#48ebd0",
    pos: { x: -2, y: -4, z: 240, rx: -6, ry: 6, rz: 2, scale: 1.15 },
    parallaxFactor: 1.6,
    svgIcon: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="15" stroke="currentColor" strokeWidth="2" strokeDasharray="4 2" />
        <path d="M14 24L20 12L26 24L20 20L14 24Z" fill="currentColor" />
        <path d="M20 20V30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "wuest-partner",
    name: "WÜEST PARTNER",
    category: "Expertise & Conseil",
    tagline: "Évaluation & Durabilité Immobilière",
    initials: "WP",
    accent: "#ffffff",
    pos: { x: 30, y: 8, z: 40, rx: 5, ry: -16, rz: -2, scale: 1.0 },
    parallaxFactor: 1.1,
    svgIcon: (
      <svg className="w-8 h-8" viewBox="0 0 40 40" fill="none">
        <path d="M8 12L20 32L32 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 12L20 22L26 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "realstone",
    name: "REALSTONE SA",
    category: "Gestion d'Actifs",
    tagline: "Investissement Durable Suisse",
    initials: "RS",
    accent: "#72dfc4",
    pos: { x: -18, y: 26, z: -30, rx: -8, ry: 10, rz: 3, scale: 0.96 },
    parallaxFactor: 0.9,
    svgIcon: (
      <svg className="w-8 h-8" viewBox="0 0 40 40" fill="none">
        <rect x="6" y="16" width="12" height="18" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <rect x="22" y="8" width="12" height="26" rx="2" stroke="currentColor" strokeWidth="1.8" fill="currentColor" fillOpacity="0.2" />
      </svg>
    ),
  },
  {
    id: "procimmo",
    name: "PROCIMMO SA",
    category: "Gestion Immobilière",
    tagline: "Fonds Immobiliers Spécialisés",
    initials: "PROC",
    accent: "#52c2a5",
    pos: { x: 16, y: 30, z: 150, rx: 10, ry: -12, rz: -4, scale: 1.08 },
    parallaxFactor: 1.4,
    svgIcon: (
      <svg className="w-8 h-8" viewBox="0 0 40 40" fill="none">
        <polygon points="20,4 35,13 35,27 20,36 5,27 5,13" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="currentColor" fillOpacity="0.15" />
        <circle cx="20" cy="20" r="5" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "naef",
    name: "NAEF IMMOBILIER",
    category: "Régie & Gérance",
    tagline: "Valorisation & Gestion de Parcs",
    initials: "NAEF",
    accent: "#d4af37",
    pos: { x: 36, y: -12, z: -180, rx: -10, ry: 16, rz: 6, scale: 0.85 },
    parallaxFactor: 0.6,
    svgIcon: (
      <svg className="w-8 h-8" viewBox="0 0 40 40" fill="none">
        <path d="M8 32C8 20 18 10 32 10V32H8Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.2" />
        <circle cx="24" cy="18" r="4" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: "schl-partner",
    name: "PROGRAMMES SCHL & BKN",
    category: "Accompagnement Subventions",
    tagline: "Points Énergétiques & Financement",
    initials: "SCHL",
    accent: "#6ee7b7",
    pos: { x: -38, y: -34, z: 20, rx: 6, ry: -6, rz: -2, scale: 0.92 },
    parallaxFactor: 0.85,
    svgIcon: (
      <svg className="w-8 h-8" viewBox="0 0 40 40" fill="none">
        <path d="M20 6L34 16V34H6V16L20 6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M15 22L19 26L26 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function FeaturesJetFlyby({
  titleStart = "ILS NOUS FONT",
  titleEnd = "CONFIANCE.",
  subtitle = "Nous accompagnons les propriétaires et les investisseurs immobiliers dans l'optimisation énergétique et la valorisation de leurs immeubles.",
  specs = [
    { label: "Immeubles valorisés", value: "+120" },
    { label: "Performance énergétique", value: "-35% CO₂" },
    { label: "Subventions SCHL", value: "100% gérées" },
  ],
  className = "",
}: FeaturesJetFlybyProps) {
  const rootRef = useRef<HTMLElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const scene3dRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const botRef = useRef<HTMLDivElement>(null);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const titlesOn = useInView(rootRef, { once: true, margin: "0px 0px -65% 0px" });
  const botOn = useInView(rootRef, { once: true, margin: "0px 0px -80% 0px" });
  const subLines = subtitle.split(/(?<=[.!?])\s+/);

  // Mouse tilt interaction effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useGSAP(
    () => {
      const area = areaRef.current;
      const stage = stageRef.current;
      const scene3d = scene3dRef.current;
      const left = leftRef.current;
      const right = rightRef.current;
      const bot = botRef.current;

      if (!area || !stage || !scene3d) return;

      const cardElements = cardsRef.current.filter(Boolean) as HTMLDivElement[];

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const mainTl = gsap.timeline({
        scrollTrigger: {
          trigger: area,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
        },
      });

      // Overall 3D Scene translation and subtle rotation on scroll
      mainTl.fromTo(
        scene3d,
        {
          rotateX: 12,
          rotateY: -8,
          scale: 0.9,
          z: -100,
        },
        {
          rotateX: -10,
          rotateY: 14,
          scale: 1.15,
          z: 200,
          ease: "none",
        },
        0
      );

      // Parallax movement for each 3D partner card at different speeds & depths
      cardElements.forEach((card, idx) => {
        const partner = PARTNERS[idx];
        if (!partner) return;

        const depthDelta = partner.parallaxFactor * 420;
        const xDelta = partner.pos.x * 0.45;
        const yDelta = partner.pos.y * 0.35 - depthDelta * 0.12;

        mainTl.fromTo(
          card,
          {
            x: `${partner.pos.x}vw`,
            y: `${partner.pos.y}vh`,
            z: partner.pos.z,
            rotateX: partner.pos.rx,
            rotateY: partner.pos.ry,
            rotateZ: partner.pos.rz,
            scale: partner.pos.scale,
            opacity: 0.7,
          },
          {
            x: `${partner.pos.x + xDelta}vw`,
            y: `${partner.pos.y + yDelta}vh`,
            z: partner.pos.z + depthDelta,
            rotateX: partner.pos.rx + 22,
            rotateY: partner.pos.ry - 18,
            rotateZ: partner.pos.rz + 6,
            scale: partner.pos.scale * 1.18,
            opacity: 1,
            ease: "power2.out",
          },
          0
        );
      });

      // Fade title splits out as user reaches bottom of the scroll track
      if (left && right && bot) {
        mainTl
          .to(left, { x: "-40vw", opacity: 0.3, ease: IN }, 0.7)
          .to(right, { x: "40vw", opacity: 0.3, ease: IN }, 0.7)
          .to(bot, { opacity: 0.9, y: "-1vh", ease: "power1.out" }, 0.75);
      }
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} aria-label={`${titleStart} ${titleEnd}`} className={`relative z-[1] bg-[#0D3529] text-white ${className}`}>
      {/* Background with SUBCO colors (#0D3529, forest green gradients, ambient glowing light) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,#165240_0%,#0d3529_55%,#051b14_100%)] opacity-95" />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] h-[65vh] bg-[radial-gradient(circle_at_center,rgba(42,232,168,0.12)_0%,rgba(13,53,41,0)_70%)] blur-3xl transition-transform duration-700 ease-out"
          style={{
            transform: `translate(calc(-50% + ${mousePos.x * 25}px), calc(-50% + ${mousePos.y * 25}px))`,
          }}
        />
        <div className="absolute top-[-10vh] right-[-10vw] w-[50vw] h-[50vh] bg-[radial-gradient(circle_at_center,rgba(226,196,136,0.08)_0%,transparent_60%)] blur-3xl" />
        <div className="absolute bottom-[-10vh] left-[-10vw] w-[60vw] h-[60vh] bg-[radial-gradient(circle_at_center,rgba(168,230,207,0.07)_0%,transparent_60%)] blur-3xl" />
      </div>

      <div ref={areaRef} className="relative h-[400vh]">
        <div ref={stageRef} data-flight className="sticky top-0 h-[100vh] overflow-hidden">
          {/* Top Left Title */}
          <div className="absolute inset-x-[var(--gutter)] top-[15.5vh] z-10 pointer-events-none">
            <div ref={leftRef}>
              <SplitReveal
                text={titleStart}
                mode="chars"
                as="h2"
                className="text-[length:var(--text-h1)] font-[200] leading-none tracking-[0.05em] whitespace-nowrap uppercase text-white/90 drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
                delay={0}
                show={titlesOn}
              />
            </div>
          </div>

          {/* 3D Partner Logos Stage */}
          <div
            className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none"
            style={{ perspective: "1200px" }}
          >
            <div
              ref={scene3dRef}
              className="relative w-full h-full flex items-center justify-center transition-colors duration-300 ease-out will-change-transform"
              style={{
                transformStyle: "preserve-3d",
                transform: `rotateX(${mousePos.y * -4}deg) rotateY(${mousePos.x * 6}deg)`,
              }}
            >
              {PARTNERS.map((partner, index) => (
                <div
                  key={partner.id}
                  ref={(el) => {
                    cardsRef.current[index] = el;
                  }}
                  style={
                    {
                      "--partner-accent": partner.accent,
                      "--float-delay": `${(index % 4) * 0.8}s`,
                    } as CSSProperties
                  }
                  className="absolute pointer-events-auto group will-change-transform"
                >
                  {/* Glassmorphism Card Frame */}
                  <div className="relative flex flex-col items-start gap-3 p-5 md:p-6 rounded-2xl bg-[#0d3529]/65 backdrop-blur-xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.55),0_0_30px_color-mix(in_srgb,var(--partner-accent)_15%,transparent)] transition-all duration-500 hover:border-white/40 hover:scale-105 hover:shadow-[0_30px_60px_rgba(0,0,0,0.7),0_0_40px_color-mix(in_srgb,var(--partner-accent)_30%,transparent)]">
                    {/* Top row: Icon + Initials badge */}
                    <div className="flex items-center justify-between w-full gap-6">
                      <div className="p-2.5 rounded-xl bg-white/10 text-[var(--partner-accent)] border border-white/10 shadow-inner group-hover:bg-white/20 transition-colors">
                        {partner.svgIcon}
                      </div>
                      <span className="text-xs font-mono tracking-widest px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-white/70">
                        {partner.initials}
                      </span>
                    </div>

                    {/* Partner Name & Details */}
                    <div className="flex flex-col gap-0.5 mt-1">
                      <h3 className="text-base md:text-lg font-semibold tracking-wide uppercase text-white group-hover:text-[var(--partner-accent)] transition-colors">
                        {partner.name}
                      </h3>
                      <p className="text-xs tracking-wider uppercase text-emerald-200/80 font-medium">
                        {partner.category}
                      </p>
                    </div>

                    {/* Subtle Tagline */}
                    <p className="text-[11px] leading-relaxed text-white/60 font-light max-w-[200px] border-t border-white/10 pt-2 mt-1">
                      {partner.tagline}
                    </p>

                    {/* Corner accent glow */}
                    <div className="absolute top-0 right-0 w-16 h-16 bg-[radial-gradient(circle_at_top_right,color-mix(in_srgb,var(--partner-accent)_20%,transparent)_0%,transparent_70%)] rounded-tr-2xl pointer-events-none" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Right Title */}
          <div className="absolute inset-0 z-10 px-[var(--gutter)] pointer-events-none">
            <div className="absolute inset-x-[var(--gutter)] top-[15.5vh] flex items-start justify-end">
              <div ref={rightRef} className="absolute top-[46vh] right-0">
                <SplitReveal
                  text={titleEnd}
                  mode="chars"
                  as="h2"
                  className="text-right text-[length:var(--text-h1)] font-[200] leading-none tracking-[0.05em] whitespace-nowrap uppercase text-white/90 drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
                  delay={0}
                  show={titlesOn}
                />
              </div>
            </div>

            {/* Bottom Section: Subtitle & Specs */}
            <div
              ref={botRef}
              className="absolute inset-x-[var(--gutter)] bottom-[7vh] flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between md:gap-12 pointer-events-auto"
            >
              <BlurReveal
                as="div"
                y={0}
                blurAmount={14}
                duration={1}
                ease={EASE_OUT}
                show={botOn}
                className="max-w-xl text-[length:var(--text-body-lg)] leading-[1.6] tracking-[var(--lead-tracking)] text-emerald-100/90 font-light"
              >
                {subLines.map((line, i) => (
                  <p key={i} className="mb-2 last:mb-0">
                    {line}
                  </p>
                ))}
              </BlurReveal>

              <BlurReveal
                y={0}
                blurAmount={14}
                duration={1}
                ease={EASE_OUT}
                delay={0.1}
                show={botOn}
                className="grid grid-cols-2 gap-x-8 gap-y-4 md:flex md:gap-[clamp(24px,4vw,64px)]"
              >
                {specs.map((spec) => (
                  <div key={spec.label} className="flex flex-col gap-1.5 p-3 rounded-xl bg-white/5 backdrop-blur-md border border-white/10">
                    <p className="text-[length:var(--text-label)] tracking-[0.2em] text-emerald-300/80 uppercase font-mono">{spec.label}</p>
                    <p className="text-[length:var(--text-body-lg)] font-semibold leading-none tracking-wide text-white uppercase">{spec.value}</p>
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
