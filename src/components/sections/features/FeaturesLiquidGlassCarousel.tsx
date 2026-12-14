import { useEffect, useRef, useState } from "react";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import { localMediaSrc } from "@/components/kit/mediaSrc";
import { ChevronLeft, ChevronRight } from "lucide-react";

type FeaturesLiquidGlassCarouselProps = {
  className?: string;
};

const partnerItems = [
  {
    image: "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797207209329-1m6os1at.png",
    title: "250M+ EN PORTEFEUILLE",
    subtitle: "SOCIÉTÉ MÈRE",
    alt: "250M+ EN PORTEFEUILLE — SOCIÉTÉ MÈRE",
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797207209330-zrcq4z6j.png",
    title: "IMMO ALLIANCES",
    subtitle: "NOUS FAIT CONFIANCE POUR AUGMENTER LA VALEUR DE SES IMMEUBLES",
    alt: "IMMO ALLIANCES — NOUS FAIT CONFIANCE POUR AUGMENTER LA VALEUR DE SES IMMEUBLES",
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797207073546-tu43g5y4.png",
    title: "ELEVate",
    subtitle: "NOUS FAIT CONFIANCE POUR AUGMENTER LA VALEUR DE SES IMMEUBLES",
    alt: "ELEVate — NOUS FAIT CONFIANCE POUR AUGMENTER LA VALEUR DE SES IMMEUBLES",
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797207073548-4i33evx0.png",
    title: "GFI CAPITAL",
    subtitle: "PLUS DE 1,6 M$ DE VALEUR AJOUTÉE AU PORTEFEUILLE",
    alt: "GFI CAPITAL — PLUS DE 1,6 M$ DE VALEUR AJOUTÉE AU PORTEFEUILLE",
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797207073549-ailb5bg7.png",
    title: "OVA",
    subtitle: "INVESTISSEUR PARTENAIRE",
    alt: "OVA — INVESTISSEUR PARTENAIRE",
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797207073549-sbjmtqw5.png",
    title: "ORÉA",
    subtitle: "ÉVALUATION IMMOBILIÈRE",
    alt: "ORÉA — ÉVALUATION IMMOBILIÈRE",
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NOkOTcVBrjYIiNDJYu9p60M5HL/uploaded-1797207073550-2e6pp1sl.png",
    title: "DESJARDINS",
    subtitle: "SOUTIEN FINANCIER",
    alt: "DESJARDINS — SOUTIEN FINANCIER",
  },
];

export default function FeaturesLiquidGlassCarousel({
  className = "",
}: FeaturesLiquidGlassCarouselProps) {
  const rootRef = useRef<HTMLElement>(null);
  const blocksRef = useRef<(HTMLDivElement | null)[]>([]);
  const [controlledIndex, setControlledIndex] = useState(0);

  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);

  const handleMobileScroll = () => {
    const el = mobileScrollRef.current;
    if (!el) return;
    const scrollPosition = el.scrollLeft;
    const totalWidth = el.scrollWidth - el.clientWidth;
    if (totalWidth <= 0) return;
    
    const cardWidth = el.scrollWidth / partnerItems.length;
    const newIdx = Math.round(scrollPosition / cardWidth);
    const clampedIdx = Math.max(0, Math.min(partnerItems.length - 1, newIdx));
    if (clampedIdx !== mobileActiveIndex) {
      setMobileActiveIndex(clampedIdx);
    }
  };

  const scrollToMobileSlide = (idx: number) => {
    const el = mobileScrollRef.current;
    if (!el) return;
    const targetIdx = Math.max(0, Math.min(partnerItems.length - 1, idx));
    const cardWidth = el.scrollWidth / partnerItems.length;
    el.scrollTo({ left: targetIdx * cardWidth, behavior: "smooth" });
    setMobileActiveIndex(targetIdx);
  };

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
    <div className={className}>
      {/* Mobile view (< md): dedicated clean, touch-friendly horizontal carousel */}
      <section
        aria-label="Nos partenaires"
        className="block md:hidden py-14 px-4 bg-[#F6F4F0] text-[#0F1B2F] relative z-[1]"
      >
        <div className="max-w-md mx-auto text-center mb-6">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#0F1B2F]/60 mb-1">
            NOS PARTENAIRES
          </p>
          <h2 className="text-xl font-bold tracking-tight text-[#0F1B2F] uppercase">
            ILS NOUS FONT CONFIANCE
          </h2>
        </div>

        {/* Horizontal Scroll Track */}
        <div
          ref={mobileScrollRef}
          onScroll={handleMobileScroll}
          className="flex snap-x snap-mandatory overflow-x-auto scrollbar-none gap-4 px-2 py-3 touch-pan-x"
          style={{ scrollBehavior: "smooth" }}
        >
          {partnerItems.map((item, idx) => (
            <div
              key={idx}
              className="flex-none snap-center w-[85vw] max-w-[320px] bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-md border border-black/5 flex flex-col items-center justify-between min-h-[270px] text-center"
            >
              {/* Logo Frame: clear white backdrop for high contrast & clarity */}
              <div className="w-full flex-1 flex items-center justify-center p-3 rounded-xl bg-white/60">
                <img
                  src={localMediaSrc(item.image)}
                  alt={item.alt || item.title}
                  className="max-h-24 max-w-[85%] w-auto object-contain drop-shadow-sm transition-transform duration-300"
                />
              </div>

              {/* Title & Subtitle */}
              <div className="mt-4 w-full">
                <h3 className="text-base font-bold tracking-wide uppercase text-[#0F1B2F] leading-snug">
                  {item.title}
                </h3>
                {item.subtitle && (
                  <p className="mt-1 text-xs tracking-wider uppercase text-[#0F1B2F]/70 line-clamp-2">
                    {item.subtitle}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Navigation Controls */}
        <div className="mt-6 flex items-center justify-between max-w-[320px] mx-auto px-2">
          <button
            onClick={() => scrollToMobileSlide(mobileActiveIndex - 1)}
            disabled={mobileActiveIndex === 0}
            aria-label="Logo précédent"
            className="p-2.5 rounded-full bg-white shadow-sm border border-black/10 text-[#0F1B2F] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white active:scale-95 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Pagination dots & counter */}
          <div className="flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-1.5">
              {partnerItems.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => scrollToMobileSlide(idx)}
                  aria-label={`Aller au logo ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === mobileActiveIndex
                      ? "w-6 bg-[#0F1B2F]"
                      : "w-2 bg-[#0F1B2F]/25"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-mono font-medium tracking-widest text-[#0F1B2F]/60">
              {String(mobileActiveIndex + 1).padStart(2, "0")} / {String(partnerItems.length).padStart(2, "0")}
            </span>
          </div>

          <button
            onClick={() => scrollToMobileSlide(mobileActiveIndex + 1)}
            disabled={mobileActiveIndex === partnerItems.length - 1}
            aria-label="Logo suivant"
            className="p-2.5 rounded-full bg-white shadow-sm border border-black/10 text-[#0F1B2F] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white active:scale-95 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Desktop view (>= md): 800vh sticky 3D WebGL LiquidGlassCarousel */}
      <section
        ref={rootRef}
        aria-label="Nos partenaires"
        data-nav-tone="light"
        className="hidden md:block relative z-[1] h-[800vh] bg-[#F6F4F0]"
      >
        {/* Sticky container for the carousel */}
        <div className="sticky top-0 h-[100vh] w-full overflow-hidden bg-[#F6F4F0]">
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
              className="h-[100vh] w-full invisible"
            />
          ))}
        </div>
      </section>
    </div>
  );
}

