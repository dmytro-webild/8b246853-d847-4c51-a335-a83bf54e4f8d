import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";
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

export default function FeaturesGlobeBoardingPass({
  title = "Fly anywhere",
  cities = ["New York", "London", "Dubai", "Tokyo", "Paris", "Monaco", "Aspen", "Shanghai", "Rio de Janeiro", "São Paulo"],
  word = "Global",
  className = "",
}: FeaturesGlobeBoardingPassProps) {
  const root = useRef<HTMLElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const city = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const wordRef = useRef<HTMLParagraphElement>(null);
  const globe = useRef<HTMLDivElement>(null);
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
      <div ref={area} className="relative min-h-[180vh]">
        <div ref={stage} className="sticky top-0 h-screen overflow-hidden">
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
      </div>
    </section>
  );
}
