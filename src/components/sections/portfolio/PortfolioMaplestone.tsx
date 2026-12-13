import { motion, useReducedMotion } from "motion/react";
import Media from "@/components/kit/Media";
import { Building, MapPin } from "lucide-react";

export default function PortfolioMaplestone() {
  const reduce = useReducedMotion();

  const properties = [
    {
      id: "saint-laurent",
      title: "Édifice Commercial Saint-Laurent",
      category: "Immeuble commercial & Bureaux",
      location: "Montréal, QC",
      surface: "42 500 pi²",
      units: "18 unités",
      value: "4 850 000 $",
      occupancy: "100 %",
      image: "https://img.b2bpic.net/free-photo/skyline-cityscape-business-light-financial_1127-2801.jpg",
      alt: "skyline cityscape business light financial",
    },
    {
      id: "dorchester",
      title: "Le Dorchester Plaza",
      category: "Multi-résidentiel & Commerce",
      location: "Centre-ville",
      surface: "38 200 pi²",
      units: "24 log. + 4 comm.",
      value: "5 200 000 $",
      occupancy: "98,5 %",
      image: "https://img.b2bpic.net/free-photo/white-blue-high-rise-building-captured-day-time_181624-6030.jpg",
      alt: "white and blue high rise building captured at day time",
    },
    {
      id: "mont-royal",
      title: "Complexe Immobilier Mont-Royal",
      category: "Immeuble mixte patrimonial",
      location: "Plateau Mont-Royal",
      surface: "26 800 pi²",
      units: "14 unités",
      value: "4 200 000 $",
      occupancy: "100 %",
      image: "https://img.b2bpic.net/free-photo/ancient-window-old-building-quebec-city_649448-2008.jpg",
      alt: "Ancient window of old building in Quebec City",
    },
  ];

  return (
    <section id="portefeuille" className="relative py-[var(--section-space)] text-[#EAE5DB]">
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
                <span>PROPRIÉTÉS · PROPERTIES</span>
              </motion.div>

              <motion.h2
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-['Cormorant_Garamond',serif] font-medium text-[36px] sm:text-[44px] text-[#EAE5DB] leading-none"
              >
                Notre portefeuille
              </motion.h2>
            </div>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-['Jost',sans-serif] text-[15px] font-light text-[#EAE5DB]/80 max-w-md leading-relaxed"
            >
              Une sélection rigoureuse d'immeubles commerciaux et multi-résidentiels acquis pour la détention à long terme.
            </motion.p>
          </div>

          {/* Properties Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--gap)]">
            {properties.map((prop, idx) => (
              <motion.div
                key={prop.id}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.12 }}
                className="kit-card flex flex-col justify-between h-full group hover:border-[#C98B3B]/50 transition-all duration-300 overflow-hidden"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Media
                    src={prop.image}
                    alt={prop.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-[#030C10]/85 backdrop-blur-md px-3 py-1 rounded-[2px] border border-[#C98B3B]/40">
                    <span className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#C98B3B]">
                      {prop.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col justify-between flex-grow gap-6">
                  <div>
                    <div className="flex items-center gap-2 text-[#5A4A3F] font-mono text-[11px] uppercase tracking-wider mb-2">
                      <MapPin className="w-3.5 h-3.5 text-[#C98B3B]" />
                      <span>{prop.location}</span>
                    </div>

                    <h3 className="font-['Cormorant_Garamond',serif] font-medium text-[24px] text-[#EAE5DB] group-hover:text-[#C98B3B] transition-colors leading-snug">
                      {prop.title}
                    </h3>
                  </div>

                  {/* Financial & Physical Metrics */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#EAE5DB]/10 bg-[#030C10]/60 p-4 rounded-[2px]">
                    <div>
                      <span className="font-mono text-[10px] text-[#5A4A3F] block uppercase tracking-wider">Superficie</span>
                      <span className="font-['EB_Garamond',serif] font-medium text-lg text-[#EAE5DB] chiffre">{prop.surface}</span>
                    </div>

                    <div>
                      <span className="font-mono text-[10px] text-[#5A4A3F] block uppercase tracking-wider">Occupation</span>
                      <span className="font-['EB_Garamond',serif] font-medium text-lg text-[#C98B3B] chiffre">{prop.occupancy}</span>
                    </div>

                    <div>
                      <span className="font-mono text-[10px] text-[#5A4A3F] block uppercase tracking-wider">Taille</span>
                      <span className="font-['EB_Garamond',serif] font-medium text-base text-[#EAE5DB] chiffre">{prop.units}</span>
                    </div>

                    <div>
                      <span className="font-mono text-[10px] text-[#5A4A3F] block uppercase tracking-wider">Valeur estimée</span>
                      <span className="font-['EB_Garamond',serif] font-medium text-base text-[#EAE5DB] chiffre">{prop.value}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Total Summary Footer Box */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="kit-card p-6 lg:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-[#C98B3B]/30"
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-[2px] bg-[#C98B3B]/15 border border-[#C98B3B]/40 flex items-center justify-center shrink-0 text-[#C98B3B]">
                <Building className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-['Cormorant_Garamond',serif] font-medium text-xl text-[#EAE5DB]">
                  Total du portefeuille sous gestion
                </h4>
                <p className="font-['Jost',sans-serif] text-[13px] text-[#EAE5DB]/70 font-light mt-0.5">
                  Tous nos immeubles font l'objet d'un suivi comptable et d'un contrôle de rendement continus.
                </p>
              </div>
            </div>

            <div className="flex items-baseline gap-3 shrink-0">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#C98B3B]">Chiffre vedette :</span>
              <span className="font-['EB_Garamond',serif] font-medium text-[36px] text-[#EAE5DB] chiffre">14 250 000 $</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
