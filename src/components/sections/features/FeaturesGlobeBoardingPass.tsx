import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";
import SplitReveal from "@/components/kit/SplitReveal";
import DottedGlobe from "@/components/kit/DottedGlobe";

gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);
CustomEase.create("Out", "0.25,1,0.5,1");

type Link = { text: string; href: string };
type Pass = { number: string; label: string; brand: string; description: string };
type Stop = { code: string; city: string };
type Route = { label: string; model: string; from: Stop; to: Stop; stats: { label: string; value: string }[]; description: string };

type FeaturesGlobeBoardingPassProps = {
  title?: string;
  cities?: string[];
  word?: string;
  pass?: Pass;
  route?: Route;
  description?: string;
  links?: Link[];
  note?: string;
  className?: string;
};

const BARS = Array.from({ length: 32 }, (_, i) => ((i + 1) % 4 === 0 ? "h-[3px]" : (i + 1) % 3 === 0 ? "h-px" : "h-[2px]"));

export default function FeaturesGlobeBoardingPass({
  title = "Fly anywhere",
  cities = ["New York", "London", "Dubai", "Tokyo", "Paris", "Monaco", "Aspen", "Shanghai", "Rio de Janeiro", "São Paulo"],
  word = "Global",
  pass = { number: "1958", label: "First flight, Altavento I", brand: "Altavento", description: "From the first Altavento I to the V800, every aircraft has carried the same promise: further, faster and quieter than anything else in the sky." },
  route = {
    label: "Nonstop",
    model: "V700",
    from: { code: "NYC", city: "New York" },
    to: { code: "LON", city: "London" },
    stats: [
      { label: "Distance", value: "≈ 3,000 nm" },
      { label: "Flight time", value: "≈ 6 h 45" },
      { label: "Cruise", value: "Mach 0.90" },
      { label: "Arrive", value: "Rested" },
    ],
    description: "Breakfast in Manhattan, dinner in Mayfair, and enough range left over to keep going.",
  },
  description = "Wherever you are headed, nonstop, in total comfort",
  links = [
    { text: "Savannah, Georgia", href: "#contact" },
    { text: "Contact us", href: "#contact" },
  ],
  note = "For inquiries",
  className = "",
}: FeaturesGlobeBoardingPassProps) {
  const root = useRef<HTMLElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const city = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const wordRef = useRef<HTMLParagraphElement>(null);
  const globe = useRef<HTMLDivElement>(null);
  const passWrap = useRef<HTMLDivElement>(null);
  const passCard = useRef<HTMLElement>(null);
  const routeCard = useRef<HTMLElement>(null);
  const bot = useRef<HTMLDivElement>(null);
  const n = cities.length;
  const rows = [...cities, ...cities, ...cities];

  useGSAP(
    () => {
      const items = Array.from(list.current?.children ?? []) as HTMLElement[];
      const step = 100 / rows.length;
      let i = 5 % Math.max(1, n);
      const mark = (k: number) => items.forEach((e, j) => e.toggleAttribute("data-current", j % n === k % n));
      gsap.set(list.current, { yPercent: -step * (i - 2) });
      mark(i);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap
        .timeline({ scrollTrigger: { trigger: area.current, start: "top top", end: "+=140%", scrub: true } })
        .fromTo(wordRef.current, { y: "40vh" }, { y: "0vh", ease: "none" }, 0)
        .fromTo(globe.current, { yPercent: 135, scale: 2 }, { yPercent: 0, scale: 1, ease: "none" }, 0);
      gsap.fromTo(stage.current, { "--gx-fade": 0 }, { "--gx-fade": 1, ease: "none", scrollTrigger: { trigger: bot.current, start: "top bottom", end: "bottom bottom", scrub: true } });
      gsap.to(city.current, { autoAlpha: 0, y: "-8vh", ease: "none", scrollTrigger: { trigger: passWrap.current, start: "top 60%", end: "top top", scrub: true } });
      gsap.from(passCard.current, { rotate: -4, y: "10vh", ease: "none", scrollTrigger: { trigger: passWrap.current, start: "top bottom", end: "center center", scrub: true } });
      gsap.from(routeCard.current, { rotate: 4, y: "14vh", ease: "none", scrollTrigger: { trigger: routeCard.current, start: "top bottom", end: "center 55%", scrub: true } });

      if (n < 5) return;
      const next = () => {
        const k = i + 1;
        mark(k);
        gsap.to(list.current, {
          yPercent: -step * (k - 2),
          duration: 0.6,
          ease: "Out",
          onComplete: () => {
            i = k >= n + 5 ? k - n : k;
            gsap.set(list.current, { yPercent: -step * (i - 2) });
          },
        });
      };
      const loop = gsap.timeline({ repeat: -1 }).call(next).to({}, { duration: 0.8 });
      const gate = ScrollTrigger.create({ trigger: area.current, start: "top bottom", end: "bottom top", onToggle: (self) => (self.isActive ? loop.resume() : loop.pause()) });
      if (!gate.isActive) loop.pause();
    },
    { scope: root, dependencies: [n] },
  );

  return (
    <section ref={root} aria-label={title} className={`relative z-[1] bg-[linear-gradient(180deg,var(--sky-1)_0,var(--sky-4)_50vh,var(--sky-5)_130vh,var(--accent)_210vh,var(--sky-6)_280vh,var(--sky-7)_340vh,var(--deep)_100%)] text-deep-foreground in-data-[gl=on]:bg-transparent in-data-[gl=on]:bg-none ${className}`}>
      <div ref={area} className="relative">
        <div ref={stage} className="sticky top-0 h-svh md:h-screen overflow-hidden [mask-image:linear-gradient(180deg,black_calc(100%_-_46vh),color-mix(in_srgb,black_calc((1_-_var(--gx-fade,0))*100%),transparent)_100%)]">
          <div ref={city} className="absolute inset-x-0 top-[18vh] z-[2] flex flex-col items-center gap-[10px] md:top-[24vh] md:grid md:grid-cols-[1fr_70px_auto_70px_1fr] md:items-center md:gap-[18px]">
            <p className="text-[length:var(--text-body-lg)] leading-[1.5] font-normal tracking-[var(--lead-tracking)] uppercase md:justify-self-end md:text-[length:var(--text-city)]">{title}</p>
            <div className="hidden h-px bg-[color-mix(in_srgb,var(--deep-foreground)_30%,transparent)] md:block" />
            <svg className="hidden md:block" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" fill="currentColor" transform="rotate(90 12 12)" />
            </svg>
            <div className="hidden h-px bg-[color-mix(in_srgb,var(--deep-foreground)_30%,transparent)] md:block" />
            <div className="relative h-[calc(var(--text-city)*1.5*5)] overflow-hidden text-center [mask-image:linear-gradient(180deg,transparent,black_35%,black_65%,transparent)] md:text-left">
              <p className="sr-only">{cities.join(", ")}</p>
              <ul ref={list} aria-hidden="true" className="m-0 list-none p-0">
                {rows.map((name, j) => (
                  <li key={j} className="h-[calc(var(--text-city)*1.5)] text-[length:var(--text-city)] leading-[1.5] font-normal tracking-[var(--lead-tracking)] whitespace-nowrap text-[color-mix(in_srgb,var(--deep-foreground)_22%,transparent)] uppercase transition-colors duration-500 data-[current]:text-deep-foreground">
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p ref={wordRef} aria-hidden="true" className="absolute inset-x-0 bottom-[14vh] z-0 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--deep-foreground)_13%,transparent),color-mix(in_srgb,var(--deep-foreground)_2%,transparent))] bg-clip-text text-center text-[length:var(--text-word)] leading-[0.8] font-medium tracking-[0.02em] whitespace-nowrap text-transparent uppercase will-change-transform">
            {word}
          </p>
          <div ref={globe} className="absolute inset-x-0 top-[42vh] z-[1] mx-auto aspect-square w-[min(88vh,70vw)] will-change-transform">
            <div className="size-full overflow-hidden rounded-full">
              <DottedGlobe trigger={root} />
            </div>
          </div>
        </div>

        <div ref={passWrap} className="relative z-[3] flex flex-col items-start gap-[10vh] px-[6vw] pt-[120vh] pb-[30vh] lg:flex-row lg:justify-between lg:gap-0 lg:pr-[14vw] lg:pl-[18vw]">
          <article ref={passCard} className="flex aspect-[3/4.2] w-[min(380px,78vw)] flex-col rounded-[6px] bg-background p-[22px] text-foreground shadow-[0_40px_80px_-30px_color-mix(in_srgb,black_70%,transparent)] lg:w-[min(380px,27vw)]">
            <div className="flex items-start justify-between">
              <h3 className="m-0 text-[length:var(--text-pass)] leading-[0.95] font-normal tracking-[0.02em]">{pass.number}</h3>
              <div aria-hidden="true" className="flex w-[34px] flex-col gap-[2px]">
                {BARS.map((h, j) => (
                  <div key={j} className={`${h} w-full bg-foreground`} />
                ))}
              </div>
            </div>
            <p className="mt-[18%] text-[length:var(--text-label)] font-normal tracking-[0.3em] uppercase">{pass.label}</p>
            <div className="mt-auto">
              <p className="mb-[14px] text-[length:var(--text-chip)] font-light tracking-[0.36em] uppercase">{pass.brand}</p>
              <p className="m-0 text-[length:var(--text-note)] leading-[1.45] text-muted-foreground [font-variation-settings:normal]">{pass.description}</p>
            </div>
          </article>

          <article ref={routeCard} className="ml-auto flex w-[min(380px,78vw)] flex-col gap-[18px] rounded-[6px] bg-card p-[22px] text-foreground shadow-[0_40px_80px_-30px_color-mix(in_srgb,black_70%,transparent)] lg:mt-[46vh] lg:ml-0 lg:w-[min(380px,27vw)]">
            <div className="flex justify-between text-[length:var(--text-label)] tracking-[0.3em] text-muted-foreground uppercase">
              <p>{route.label}</p>
              <p>{route.model}</p>
            </div>
            <div className="flex items-center justify-between gap-[10px] pt-[10px]">
              <p className="text-[length:var(--text-code)] leading-none font-normal tracking-[0.04em]">{route.from.code}</p>
              <svg className="h-auto flex-1 text-accent" viewBox="0 0 120 40" aria-hidden="true">
                <path d="M4 34 Q60 -6 116 34" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" />
                <path d="M58 13l6 1.5-6 1.5z" fill="currentColor" />
              </svg>
              <p className="text-[length:var(--text-code)] leading-none font-normal tracking-[0.04em]">{route.to.code}</p>
            </div>
            <div className="flex justify-between text-[length:var(--text-label)] tracking-[0.3em] text-muted-foreground uppercase">
              <p>{route.from.city}</p>
              <p>{route.to.city}</p>
            </div>
            <dl className="m-0 mt-[6px] grid grid-cols-2 gap-x-[14px] gap-y-[16px] border-t border-border pt-[16px]">
              {route.stats.map((s) => (
                <div key={s.label} className="flex flex-col gap-[6px]">
                  <dt className="text-[length:var(--text-label)] tracking-[0.3em] text-muted-foreground uppercase">{s.label}</dt>
                  <dd className="m-0 text-[length:var(--text-input)] tracking-[0.04em]">{s.value}</dd>
                </div>
              ))}
            </dl>
            <p className="m-0 text-[length:var(--text-note)] leading-[1.45] text-muted-foreground [font-variation-settings:normal]">{route.description}</p>
          </article>
        </div>

        <div ref={bot} className="relative z-[3] flex h-svh md:h-screen flex-col items-start justify-center gap-[40px] px-[var(--gutter)] lg:flex-row lg:items-center lg:justify-between lg:gap-0">
          <SplitReveal text={description} mode="lines" as="h3" className="max-w-[460px] text-[length:var(--text-body-lg)] leading-[1.2] md:text-[length:var(--text-lead)] font-normal tracking-[var(--lead-tracking)] uppercase" />
          <div className="flex w-full flex-col gap-[6px] lg:w-[min(420px,30vw)]">
            {links.map((l) => (
              <a key={l.text} href={l.href} className="text-[length:var(--text-link-lg)] font-light tracking-[0.04em] uppercase">
                {l.text}
              </a>
            ))}
            <div className="mt-[60px] flex items-end justify-between text-[color-mix(in_srgb,var(--deep-foreground)_70%,transparent)]">
              <div className="h-px w-[34px] bg-[color-mix(in_srgb,var(--deep-foreground)_60%,transparent)]" />
              <p className="w-min text-right text-[length:var(--text-label)] tracking-[0.3em] uppercase">{note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
