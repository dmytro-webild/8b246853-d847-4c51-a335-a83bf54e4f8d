import { useEffect, useRef, useState } from "react";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";

type FeaturesLiquidGlassCarouselProps = {
  className?: string;
};

export default function FeaturesLiquidGlassCarousel({
  className = "",
}: FeaturesLiquidGlassCarouselProps) {
  const rootRef = useRef<HTMLElement>(null);
  const blocksRef = useRef<(HTMLDivElement | null)[]>([]);
  const [controlledIndex, setControlledIndex] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const blockNum = Number(entry.target.getAttribute("data-block-number"));
            if (blockNum >= 1 && blockNum <= 7) {
              setControlledIndex(blockNum - 1);
            }
          }
        });
      },
      {
        rootMargin: "-50% 0px -50% 0px",
      }
    );

    blocksRef.current.forEach((block) => {
      if (block) observer.observe(block);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const section = rootRef.current;
    if (!section) return;

    const navObserver = new IntersectionObserver(
      ([entry]) => {
        const navEl = document.querySelector<HTMLElement>(".group\\/nav");
        if (navEl) {
          if (entry.isIntersecting) {
            navEl.dataset.tone = "light";
          } else {
            delete navEl.dataset.tone;
          }
        }
      },
      { threshold: 0 }
    );

    navObserver.observe(section);
    return () => navObserver.disconnect();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Nos partenaires"
      data-nav-tone="light"
      className={`relative z-[1] h-[800vh] bg-[#F6F4F0] ${className}`}
    >
      {/* Sticky container for the carousel */}
      <div className="sticky top-0 h-[100svh] md:h-[100vh] w-full overflow-hidden bg-[#F6F4F0]">
        <div
          aria-hidden="false"
          className="absolute inset-0 z-20 flex h-full w-full items-center justify-center opacity-100 bg-[#F6F4F0]"
        >
          <LiquidGlassCarousel
            controlledIndex={controlledIndex}
            wheel="off"
            className="h-full w-full bg-transparent"
          />
        </div>
      </div>

      {/* 7 empty invisible blocks, each 100vh tall, numbered 1 to 7 */}
      <div className="pointer-events-none aria-hidden -mt-[50vh]">
        {[1, 2, 3, 4, 5, 6, 7].map((num) => (
          <div
            key={num}
            data-block-number={num}
            ref={(el) => {
              blocksRef.current[num - 1] = el;
            }}
            className="h-[100svh] md:h-[100vh] w-full invisible"
          />
        ))}
      </div>
    </section>
  );
}
