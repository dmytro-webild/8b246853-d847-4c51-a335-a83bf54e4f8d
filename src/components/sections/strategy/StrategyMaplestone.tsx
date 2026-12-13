import { motion, useReducedMotion } from "motion/react";
import Media from "@/components/kit/Media";
import { Compass, Anchor, Clock } from "lucide-react";

export default function StrategyMaplestone() {
  const reduce = useReducedMotion();

  const pillars = [
    {
      icon: Clock,
      title: "Horizon d'investissement perpétuel",
      subtitle: "Détention patrimoniale long terme",
      description:
        "Contrairement aux fonds spéculatifs à court terme, nous conservons nos immeubles sur de très longues périodes. Cette stabilité nous permet de bâtir des relations solides avec nos locataires et d'absorber les cycles économiques.",
    },
    {
      icon: Compass,
      title: "Acquisition sélective & rigoureuse",
      subtitle: "Emplacements stratégiques & solides fondamentaux",
      description:
        "Nous sélectionnons uniquement des actifs commerciaux et multi-résidentiels situés dans des micro-marchés dynamiques présentant une demande soutenue et une rareté foncière.",
    },
    {
      icon: Anchor,
      title: "Gestion active & valeur ajoutée",
      subtitle: "Optimisation continue des actifs",
      description:
        "Notre équipe assure une gestion d'excellence : entretien préventif rigoureux, amélioration continue de la performance énergétique et optimisation des revenus locatifs sans spéculation.",
    },
  ];

  return (
    <section id="strategie" className="relative py-[var(--section-space)] text-[#EAE5DB]">
      <div className="w-[var(--container)] mx-auto">
        <div className="kit-glass p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)] flex flex-col gap-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#EAE5DB]/10">
            <div className="flex flex-col gap-3">
              <motion.div
                initial={reduce ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-3 font-mono text-[11px] font-medium tracking-[0.3em] uppercase text-[#C98B3B]"
              >
                <span className="w-6 h-[1px] bg-[#C98B3B]" />
                <span>STRATÉGIE · INVESTMENT STRATEGY</span>
              </motion.div>

              <motion.h2
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-['Cormorant_Garamond',serif] font-medium text-[36px] sm:text-[44px] text-[#EAE5DB] leading-none"
              >
                Principes fondamentaux
              </motion.h2>
            </div>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-['Jost',sans-serif] text-[15px] font-light text-[#EAE5DB]/80 max-w-md leading-relaxed"
            >
              Une vision claire, sans artifice. Nous investissons avec la conviction que la valeur réelle réside dans la constance et la qualité des actifs.
            </motion.p>
          </div>

          {/* Pillars Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--gap)]">
            {pillars.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: idx * 0.12 }}
                  className={`flex flex-col justify-between p-8 rounded-[4px] border transition-all duration-300 ${
                    idx === 0
                      ? "bg-[#C98B3B] text-[#030C10] border-[#C98B3B]"
                      : "kit-card text-[#EAE5DB] hover:border-[#C98B3B]/50"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className={`w-12 h-12 rounded-[2px] flex items-center justify-center ${
                        idx === 0 ? "bg-[#030C10]/15 text-[#030C10]" : "bg-[#C98B3B]/15 border border-[#C98B3B]/40 text-[#C98B3B]"
                      }`}>
                        <IconComp className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-[11px] font-semibold opacity-70">0{idx + 1} / 03</span>
                    </div>

                    <span className={`font-mono text-[11px] font-medium tracking-[0.25em] uppercase block mb-2 ${
                      idx === 0 ? "text-[#030C10]/80" : "text-[#C98B3B]"
                    }`}>
                      {pillar.subtitle}
                    </span>

                    <h3 className={`font-['Cormorant_Garamond',serif] font-medium text-[24px] mb-4 leading-snug ${
                      idx === 0 ? "text-[#030C10]" : "text-[#EAE5DB]"
                    }`}>
                      {pillar.title}
                    </h3>

                    <p className={`font-['Jost',sans-serif] text-[14px] font-light leading-relaxed ${
                      idx === 0 ? "text-[#030C10]/90" : "text-[#EAE5DB]/75"
                    }`}>
                      {pillar.description}
                    </p>
                  </div>

                  <div className={`mt-8 pt-4 border-t flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest ${
                    idx === 0 ? "border-[#030C10]/20 text-[#030C10]/80" : "border-[#EAE5DB]/10 text-[#5A4A3F]"
                  }`}>
                    <span className={`w-2 h-2 rounded-full ${idx === 0 ? "bg-[#030C10]" : "bg-[#C98B3B]"}`} />
                    <span>Directive 03 · Maplestone</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Banner */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="kit-card relative rounded-[4px] overflow-hidden min-h-[280px] flex items-center justify-center p-8 text-[#EAE5DB]"
          >
            <Media
              src="photo://aerial view of city commercial real estate district skyline"
              alt="Vue aérienne du quartier immobilier commercial"
              className="absolute inset-0 w-full h-full object-cover opacity-25"
            />
            <div className="relative z-10 text-center max-w-2xl flex flex-col items-center gap-4">
              <span className="font-mono text-[11px] font-medium tracking-[0.3em] uppercase text-[#C98B3B]">
                Investissement immobilier institutionnel
              </span>
              <h3 className="font-['Cormorant_Garamond',serif] font-medium text-[32px] sm:text-[40px] text-[#EAE5DB] leading-tight">
                « Des bases solides pour des générations. »
              </h3>
              <p className="font-['Jost',sans-serif] text-[15px] font-light text-[#EAE5DB]/80">
                Chaque transaction est soumise à une analyse approfondie des risques, des flux de trésorerie et de l'ancrage territorial.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
