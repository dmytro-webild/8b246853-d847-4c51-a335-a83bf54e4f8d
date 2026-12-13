import { useRef } from "react";
import { useInView } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import BlurReveal from "@/components/kit/BlurReveal";
import SplitReveal, { EASE_OUT } from "@/components/kit/SplitReveal";
import { localMediaSrc } from "@/components/kit/mediaSrc";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Item = { title: string; description: string };

type AboutCraftPortraitListProps = {
  label?: string;
  title?: string;
  description?: string;
  items?: Item[];
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
};

const MEDIA = "https://storage.googleapis.com/webild/default/templates/private-jets";

export default function AboutCraftPortraitList({
  label = "Craftsmanship",
  title = "Made by hand",
  description = "Every cabin is finished by people who have spent their careers on a single craft. Leather is cut, stitched and fitted by hand, veneers are book-matched from one log, and every panel is tuned for quiet before it leaves the hangar.",
  items = [
    { title: "Leather", description: "Hand-stitched, chosen hide by hide." },
    { title: "Veneer", description: "Book-matched from a single log." },
    { title: "Acoustics", description: "The quietest cabins in business aviation." },
    { title: "Air", description: "100% fresh air, never recirculated." },
  ],
  imageSrc = `${MEDIA}/craft.webp`,
  imageAlt = "A craftsman hand-stitching ivory leather on a cabin seat",
  className = "",
}: AboutCraftPortraitListProps) {
  const root = useRef<HTMLElement>(null);
  const pic = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const listIn = useInView(list, { once: true, margin: "0px 0px -10% 0px" });

  useGSAP(
    () => {
      const img = pic.current?.querySelector("img");
      if (!img) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(img, { scale: 1.02 });
        return;
      }
      gsap.fromTo(img, { scale: 1.22 }, { scale: 1.02, ease: "none", scrollTrigger: { trigger: pic.current, start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label={title} className={`relative bg-background py-[var(--section-space)] text-foreground in-data-[gl=on]:bg-transparent ${className}`}>
      <div className="grid grid-cols-1 items-center gap-10 px-[var(--gutter)] lg:grid-cols-2 lg:gap-0">
        <div ref={pic} className="isolate aspect-[530/703] w-full overflow-hidden rounded-[var(--radius-panel)] lg:w-[36.8vw]">
          <img src={localMediaSrc(imageSrc)} alt={imageAlt} loading="lazy" decoding="async" className="block size-full object-cover" />
        </div>
        <div className="max-w-[34rem]">
          <div className="mb-[26px] block w-max border-b border-border pb-[14px] text-foreground">
            <BlurReveal as="p" y={0} blurAmount={14} duration={1} ease={EASE_OUT} delay={0.3} className="text-[length:var(--text-label)] tracking-[0.3em] uppercase">
              {label}
            </BlurReveal>
          </div>
          <SplitReveal
            text={title}
            mode="chars"
            as="h2"
            className="text-[length:var(--text-h2)] leading-[1.02] font-[250] tracking-[0.04em] text-foreground uppercase [text-shadow:0_0_0.5em_color-mix(in_srgb,var(--halo)_20%,transparent),0_0.03em_0.1em_color-mix(in_srgb,var(--halo)_16%,transparent)]"
          />
          <SplitReveal
            text={description}
            mode="lines"
            className="mt-[26px] text-[length:var(--text-body)] leading-[1.6] text-muted-foreground [font-variation-settings:normal]"
          />
          <ul ref={list} className="mt-11 list-none p-0">
            {items.map((item, i) => (
              <BlurReveal
                key={item.title}
                as="li"
                y={0}
                blurAmount={14}
                duration={1}
                ease={EASE_OUT}
                delay={0.3 + i * 0.1}
                show={listIn}
                className="grid grid-cols-[7rem_1fr] gap-5 border-t border-border py-[18px] last:border-b md:grid-cols-[9rem_1fr]"
              >
                <p className="text-[length:var(--text-label)] tracking-[0.3em] text-foreground uppercase">{item.title}</p>
                <p className="text-[length:var(--text-body)] leading-[1.6] text-muted-foreground [font-variation-settings:normal]">{item.description}</p>
              </BlurReveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
