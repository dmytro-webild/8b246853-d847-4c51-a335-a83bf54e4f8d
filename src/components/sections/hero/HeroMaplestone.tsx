import { motion, useReducedMotion } from "motion/react";
import Media from "@/components/kit/Media";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function HeroMaplestone() {
  const reduce = useReducedMotion();
  const titleWords = ["Enraciné", "ici.", "Bâti", "pour", "durer."];

  const stats = [
    { label: "Valeur du portefeuille", value: "14 250 000 $", note: "Actifs immobiliers gérés" },
    { label: "Revenus bruts potentiels", value: "1 284 600 $", note: "Rendement annuel brut" },
    { label: "Revenu net d'exploitation", value: "758 114 $", note: "Performance nette (NOI)" },
    { label: "Taux de capitalisation", value: "5,75 %", note: "Taux global (Cap Rate)", highlight: true },
  ];

  return (
    <section id="hero" className="relative min-h-svh pt-24 pb-[var(--section-space)] text-[#EAE5DB] flex flex-col justify-center">
      <div className="w-[var(--container)] mx-auto flex flex-col gap-[clamp(2rem,4vw,4rem)]">
        {/* Main Hero Card Panel */}
        <div className="kit-glass relative overflow-hidden p-[1.5rem] lg:p-[clamp(2.5rem,4vw,4.5rem)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Narrative Column */}
            <div className="lg:col-span-7 flex flex-col items-start gap-6 relative z-10">
              {/* Over-title / Tag */}
              <motion.div
                initial={reduce ? false : { opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="flex items-center gap-3 font-mono text-[11px] font-medium tracking-[0.3em] uppercase text-[#C98B3B]"
              >
                <span className="w-6 h-[1px] bg-[#C98B3B]" />
                <span>PROPRIÉTÉS · PROPERTIES</span>
              </motion.div>

              {/* Main Headline */}
              <h1 className="font-['Cormorant_Garamond',serif] font-medium text-[clamp(2.5rem,5vw,5rem)] leading-[1.05] tracking-[0.01em] text-[#EAE5DB]">
                {titleWords.map((word, idx) => (
                  <span key={idx} className="inline-block mr-[0.25em] last:mr-0">
                    <motion.span
                      initial={reduce ? false : { opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.1 + idx * 0.08, ease: [0.19, 1, 0.22, 1] }}
                      className={word === "Bâti" || word === "pour" || word === "durer." ? "italic text-[#C98B3B] inline-block" : "inline-block"}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </h1>

              {/* Body Copy */}
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="font-['Jost',sans-serif] text-[clamp(1rem,1.2vw,1.2rem)] font-light text-[#EAE5DB]/85 leading-relaxed max-w-xl"
              >
                Nous acquérons des immeubles et les gardons longtemps. Une gestion patrimoniale rigoureuse axée sur la création de valeur durable et la stabilité financière.
              </motion.p>

              {/* Action CTAs */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <a href="#portefeuille" className="btn-primary">
                  <span className="btn-label">Voir le portefeuille</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a href="#contact" className="btn-secondary">
                  <span className="btn-label">Nous joindre</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            </div>

            {/* Right Media Framed Card */}
            <div className="lg:col-span-5 relative z-10">
              <motion.div
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="kit-card relative aspect-[4/3] lg:aspect-[4/5] rounded-[4px] overflow-hidden group shadow-2xl"
              >
                <Media
                  src="https://img.b2bpic.net/free-photo/modern-glass-building-architecture-modern-building-with-structural-lines_158595-6334.jpg"
                  alt="Modern Glass Building Architecture. Modern building, with structural lines"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030C10] via-[#030C10]/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-4 kit-glass rounded-[2px] border border-[#C98B3B]/30">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C98B3B] block">
                    Actif d'exception · Portfolio
                  </span>
                  <span className="font-['Cormorant_Garamond',serif] text-lg text-[#EAE5DB] font-medium mt-0.5 block">
                    Investissement institutionnel à long terme
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Featured Financial Stats Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[var(--gap)]">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 + idx * 0.1 }}
              className="kit-card p-6 flex flex-col justify-between gap-3 border border-[#EAE5DB]/10 hover:border-[#C98B3B]/40 transition-colors"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C98B3B]">
                {stat.label}
              </span>
              <span className={`font-['EB_Garamond',serif] font-medium text-[36px] lg:text-[42px] leading-none chiffre ${stat.highlight ? "text-[#C98B3B]" : "text-[#EAE5DB]"}`}>
                {stat.value}
              </span>
              <span className="font-['Jost',sans-serif] text-[12px] text-[#5A4A3F] font-light">
                {stat.note}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
