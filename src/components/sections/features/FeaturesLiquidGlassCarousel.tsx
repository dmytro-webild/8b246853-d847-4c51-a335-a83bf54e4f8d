import { useEffect, useRef, useState } from "react";
import LiquidGlassCarousel, { type LiquidGlassItem } from "@/components/library/osmo/sliders/LiquidGlassCarousel";

type FeaturesLiquidGlassCarouselProps = {
  items?: LiquidGlassItem[];
  className?: string;
};

export default function FeaturesLiquidGlassCarousel({
  items,
  className = "",
}: FeaturesLiquidGlassCarouselProps) {
  const rootRef = useRef<HTMLElement>(null);
  const [controlledIndex, setControlledIndex] = useState(0);

  const itemsCount = items?.length ?? 9;
  const sectionHeightVh = (itemsCount + 1) * 100;

  useEffect(() => {
    let rafId: number;

    const handleScroll = () => {
      const section = rootRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const totalScrollable = rect.height - viewportHeight;

      if (totalScrollable <= 0) return;

      const currentScroll = -rect.top;
      const rawProgress = currentScroll / totalScrollable;
      const progress = Math.max(0, Math.min(1, rawProgress));

      const continuousIndex = progress * (itemsCount - 1);
      setControlledIndex(continuousIndex);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [itemsCount]);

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
      style={{ height: `${sectionHeightVh}vh` }}
      className={`relative z-[1] bg-[#F6F4F0] ${className}`}
    >
      {/* Sticky container for the carousel */}
      <div className="sticky top-0 h-[100vh] w-full overflow-hidden bg-[#F6F4F0]">
        <div
          aria-hidden="false"
          className="absolute inset-0 z-20 flex h-full w-full items-center justify-center opacity-100 bg-[#F6F4F0]"
        >
          <LiquidGlassCarousel
            items={items}
            controlledIndex={controlledIndex}
            wheel="off"
            className="h-full w-full bg-transparent"
          />
        </div>
      </div>
    </section>
  );
}
