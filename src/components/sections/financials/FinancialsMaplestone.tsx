import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function FinancialsMaplestone() {
  const reduce = useReducedMotion();

  const financialRows = [
    {
      metric: "Revenus bruts potentiels",
      value: "1 284 600 $",
      note: "Rendement locatif brut annuel consolidé",
      highlight: false,
    },
    {
      metric: "Frais d'exploitation & taxes",
      value: "526 486 $",
      note: "Entretien, taxes municipales/scolaires & assurances",
      highlight: false,
    },
    {
      metric: "Revenu net d'exploitation (NOI)",
      value: "758 114 $",
      note: "Flux financier net généré par le portefeuille",
      highlight: true,
    },
    {
      metric: "Taux de capitalisation (Cap Rate)",
      value: "5,75 %",
      note: "Ratio d'évaluation globale des actifs immobiliers",
      highlight: true,
    },
    {
      metric: "Valeur totale du portefeuille",
      value: "14 250 000 $",
      note: "Évaluation foncière et marchande révisée déc. 2026",
      highlight: true,
    },
  ];

  return (
    <section id="performances" className="relative py-[var(--section-space)] text-[#EAE5DB]">
      <div className="w-[var(--container)] mx-auto">
        <div className="kit-glass p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)] flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Narrative Column */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <motion.div
                initial={reduce ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-3 font-mono text-[11px] font-medium tracking-[0.3em] uppercase text-[#C98B3B]"
              >
                <span className="w-6 h-[1px] bg-[#C98B3B]" />
                <span>PERFORMANCES · METRICS</span>
              </motion.div>

              <motion.h2
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-['Cormorant_Garamond',serif] font-medium text-[36px] sm:text-[44px] leading-[1.1] text-[#EAE5DB]"
              >
                Indicateurs financiers & rigueur d'analyse
              </motion.h2>

              <motion.p
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-['Jost',sans-serif] text-[16px] font-light text-[#EAE5DB]/80 leading-relaxed"
              >
                Maplestone privilégie la clarté financière absolue. Chaque immeuble acquis répond à une métrique stricte de rentabilité nette et de préservation du capital à long terme.
              </motion.p>

              {/* Quote box */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="kit-card p-6 border-l-2 border-l-[#C98B3B] mt-2"
              >
                <p className="font-['Cormorant_Garamond',serif] italic text-lg text-[#C98B3B]">
                  « On parle d'ici, sans folklore : les chiffres d'abord, les adjectifs ensuite. »
                </p>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5A4A3F] mt-3 block">
                  — Guide d'identité Maplestone
                </span>
              </motion.div>
            </div>

            {/* Right Financial Table Column */}
            <div className="lg:col-span-7">
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="kit-card overflow-hidden shadow-2xl"
              >
                <div className="p-6 border-b border-[#EAE5DB]/10 flex items-center justify-between">
                  <h3 className="font-mono text-[11px] font-medium tracking-[0.25em] uppercase text-[#C98B3B]">
                    Tableau de performance du portefeuille
                  </h3>
                  <span className="font-mono text-[10px] text-[#5A4A3F]">
                    CAD ($)
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#EAE5DB]/10 text-[#5A4A3F] font-mono text-[10px] uppercase tracking-wider">
                        <th className="py-4 px-6 font-medium">Poste financier</th>
                        <th className="py-4 px-6 font-medium text-right">Valeur consolidée</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EAE5DB]/10 font-['Jost',sans-serif]">
                      {financialRows.map((row, idx) => (
                        <tr
                          key={idx}
                          className={`hover:bg-[#EAE5DB]/5 transition-colors ${
                            row.highlight ? "bg-[#C98B3B]/10" : ""
                          }`}
                        >
                          <td className="py-4 px-6">
                            <span className={`block font-medium text-sm ${row.highlight ? "text-[#EAE5DB]" : "text-[#EAE5DB]/90"}`}>
                              {row.metric}
                            </span>
                            <span className="block text-[12px] text-[#5A4A3F] font-light mt-0.5">
                              {row.note}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-right num text-xl font-medium whitespace-nowrap text-[#EAE5DB]">
                            <span className={`font-['EB_Garamond',serif] chiffre ${row.highlight ? "text-[#C98B3B] font-semibold text-2xl" : "text-[#EAE5DB]"}`}>
                              {row.value}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-6 border-t border-[#EAE5DB]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="font-['Jost',sans-serif] text-[12px] text-[#5A4A3F] italic">
                    Formatage conforme aux standards tabulaires alignés (EB Garamond).
                  </span>
                  <a href="#contact" className="btn-link text-[#C98B3B]">
                    <span>Demander le rapport détaillé</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
