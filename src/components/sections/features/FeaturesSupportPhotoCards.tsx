import { useRef } from "react";
import { useInView } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";
import BlurReveal from "@/components/kit/BlurReveal";
import SplitReveal, { EASE_OUT } from "@/components/kit/SplitReveal";
import { localMediaSrc } from "@/components/kit/mediaSrc";

gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);
CustomEase.create("Out", "0.25,1,0.5,1");

type Item = { tag: string; title: string; description: string; imageSrc: string; imageAlt: string; focus?: string };

type FeaturesSupportPhotoCardsProps = {
  label?: string;
  note?: string;
  title?: string;
  description?: string;
  items?: Item[];
  className?: string;
};

const MEDIA = "https://storage.googleapis.com/webild/default/templates/private-jets";

export default function FeaturesSupportPhotoCards({
  label = "Customer support",
  note = "Wherever you land",
  title = "Never far from home",
  description = "Technicians, parts and engineers on call around the clock, so an aircraft on the other side of the world is looked after as if it never left Savannah.",
  items = [
    { tag: "On the way", title: "Field teams", description: "Flown to your aircraft, wherever it is.", imageSrc: `${MEDIA}/support-1.webp`, imageAlt: "A field team walking to an aircraft", focus: "50% 40%" },
    { tag: "Worldwide", title: "Service centres", description: "Company-owned, on every continent.", imageSrc: `${MEDIA}/support-2.webp`, imageAlt: "A business jet in a bright service hangar", focus: "72% 50%" },
    { tag: "24 / 7", title: "Technical operations", description: "Engineers on call, day and night.", imageSrc: `${MEDIA}/support-3.webp`, imageAlt: "A technician walking an owner through a service report", focus: "45% 50%" },
    { tag: "In service", title: "A global fleet", description: "Thousands of aircraft flying today.", imageSrc: `${MEDIA}/support-4.webp`, imageAlt: "A row of business jets on an apron below snowy mountains", focus: "50% 60%" },
  ],
  className = "",
}: FeaturesSupportPhotoCardsProps) {
  const root = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const rule = useRef<HTMLDivElement>(null);
  const ruleIn = useInView(rule, { once: true, margin: "0px 0px -10% 0px" });

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const cards = gsap.utils.toArray<HTMLElement>("article", grid.current);
      gsap.set(cards, { y: 70, autoAlpha: 0 });
      ScrollTrigger.batch(cards, {
        start: "top 92%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { y: 0, autoAlpha: 1, duration: 1.2, stagger: 0.12, ease: "Out", overwrite: true }),
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label={title} className={`relative bg-background py-[var(--section-space)] text-foreground in-data-[gl=on]:bg-transparent ${className}`}>
      <div className="px-[var(--gutter)]">
        <div ref={rule} className="flex justify-between border-b border-border pb-5">
          <BlurReveal as="p" y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.3} show={ruleIn} className="text-[length:var(--text-label)] tracking-[0.3em] text-foreground uppercase">
            {label}
          </BlurReveal>
          <BlurReveal as="p" y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.4} show={ruleIn} className="text-[length:var(--text-label)] tracking-[0.3em] text-muted-foreground uppercase">
            {note}
          </BlurReveal>
        </div>
        <div className="mt-7 mb-[clamp(32px,4vw,56px)] flex flex-col items-start gap-[4vw] lg:flex-row lg:items-end lg:justify-between">
          <SplitReveal
            text={title}
            mode="chars"
            as="h2"
            className="text-[length:var(--text-h2)] leading-[1.02] font-[250] tracking-[0.04em] text-foreground uppercase [text-shadow:0_0_0.5em_color-mix(in_srgb,var(--halo)_20%,transparent),0_0.03em_0.1em_color-mix(in_srgb,var(--halo)_16%,transparent)]"
          />
          <SplitReveal
            text={description}
            mode="lines"
            className="max-w-[360px] text-[length:var(--text-body)] leading-[1.6] text-muted-foreground [font-variation-settings:normal]"
          />
        </div>
        <div ref={grid} className="grid grid-cols-2 gap-[10px] md:gap-[var(--gap)] lg:grid-cols-4">
          {items.map((item) => (
            <article key={item.title} className="kit-card group aspect-[3/4] [font-variation-settings:'wdth'_82]">
              <img
                src={localMediaSrc(item.imageSrc)}
                alt={item.imageAlt}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: item.focus ?? "50% 50%" }}
                className="absolute inset-0 size-full object-cover transition-[scale] duration-[1.4s] ease-[var(--ease-out)] group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_srgb,black_42%,transparent)_0%,transparent_26%),linear-gradient(0deg,color-mix(in_srgb,var(--scrim)_92%,transparent)_0%,color-mix(in_srgb,var(--scrim)_55%,transparent)_24%,transparent_50%)]"
              />
              <div className="absolute inset-x-0 bottom-0 grid justify-items-start gap-y-[6px] pr-10 pb-6 pl-6 leading-[normal]">
                <p className="mb-1 rounded-full bg-deep-foreground/20 px-[11px] py-[5px] text-[length:var(--text-chip)] leading-[1.2] text-deep-foreground">{item.tag}</p>
                <h3 className="text-[length:var(--text-support)] font-semibold tracking-[0.02em] text-deep-foreground [font-variation-settings:'wdth'_125]">{item.title}</h3>
                <p className="text-[length:var(--text-card-meta)] text-deep-foreground/70">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
