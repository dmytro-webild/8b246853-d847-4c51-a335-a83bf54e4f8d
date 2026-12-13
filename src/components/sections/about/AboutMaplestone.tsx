import { motion, useReducedMotion } from "motion/react";
import Media from "@/components/kit/Media";
import MaplestoneLogo from "@/components/ui/MaplestoneLogo";

export default function AboutMaplestone() {
  const reduce = useReducedMotion();

  const values = [
    {
      step: "01 · Enraciné",
      text: "Une connaissance approfondie du marché local et de ses dynamiques immobilières.",
    },
    {
      step: "02 · Patient",
      text: "Aucun arbitrage précipité : nous conservons nos immeubles et laissons la valeur mûrir.",
    },
    {
      step: "03 · Précis",
      text: "Une discipline financière stricte où chaque chiffre est vérifié et optimisé.",
    },
  ];

  return (
    <section id="apropos" className="relative py-[var(--section-space)] text-[#EAE5DB]">
      <div className="w-[var(--container)] mx-auto">
        <div className="kit-glass p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)] flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Visual Column */}
            <div className="lg:col-span-5">
              <motion.div
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="kit-card relative rounded-[4px] overflow-hidden group shadow-2xl"
              >
                <div className="aspect-[4/5] relative">
                  <Media
                    src="https://img.b2bpic.net/free-photo/modern-stone-brick-wall-background-with-green-plant-stone-texture-with-copy-space_158595-6354.jpg"
                    alt="Modern stone brick wall background with a green plant. Stone texture with copy space"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030C10] via-transparent to-transparent" />
                </div>

                <div className="absolute bottom-6 left-6 right-6 p-6 kit-glass rounded-[2px] border border-[#C98B3B]/40">
                  <MaplestoneLogo variant="horizontal" symbolColor="#8E2A22" />
                  <p className="font-['Cormorant_Garamond',serif] italic text-base text-[#C98B3B] mt-2">
                    Enraciné ici. Bâti pour durer.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right Narrative Column */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <motion.div
                initial={reduce ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-3 font-mono text-[11px] font-medium tracking-[0.3em] uppercase text-[#C98B3B]"
              >
                <span className="w-6 h-[1px] bg-[#C98B3B]" />
                <span>À PROPOS · ABOUT US</span>
              </motion.div>

              <motion.h2
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-['Cormorant_Garamond',serif] font-medium text-[36px] sm:text-[46px] leading-[1.08] text-[#EAE5DB]"
              >
                Enraciné. Patient. Précis.
              </motion.h2>

              <motion.p
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-['Jost',sans-serif] text-[17px] font-light text-[#EAE5DB]/90 leading-[1.6]"
              >
                Maplestone Real Estate Investment est une société d'investissement immobilier axée sur la détention à long terme d'immeubles commerciaux et multi-résidentiels.
              </motion.p>

              <motion.p
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-['Jost',sans-serif] text-[15px] font-light text-[#EAE5DB]/75 leading-relaxed"
              >
                Notre approche se distingue par sa sobriété et son pragmatisme. Nous privilégions une analyse financière exhaustive, une sélection rigoureuse des actifs et une gestion rigoureuse de nos propriétés. Chez Maplestone, chaque décision d'acquisition s'inscrit dans une perspective patrimoniale qui s'évalue en décennies.
              </motion.p>

              {/* Core Values Summary Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#EAE5DB]/15 mt-2">
                {values.map((v, idx) => (
                  <motion.div
                    key={v.step}
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                    className="kit-card p-4 flex flex-col gap-1.5"
                  >
                    <span className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#C98B3B]">
                      {v.step}
                    </span>
                    <p className="font-['Jost',sans-serif] text-[13px] text-[#EAE5DB]/80 font-light leading-snug">
                      {v.text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
