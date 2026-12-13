import { motion, useReducedMotion } from "motion/react";
import { useSiteForm } from "@/components/kit/submitForm";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";

export default function ContactMaplestone() {
  const reduce = useReducedMotion();
  const form = useSiteForm();

  return (
    <section id="contact" className="relative py-[var(--section-space)] text-[#EAE5DB]">
      <div className="w-[var(--container)] mx-auto">
        <div className="kit-glass p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)] flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Direct Information */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <motion.div
                initial={reduce ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-3 font-mono text-[11px] font-medium tracking-[0.3em] uppercase text-[#C98B3B]"
              >
                <span className="w-6 h-[1px] bg-[#C98B3B]" />
                <span>CONTACT · NOUS JOINDRE</span>
              </motion.div>

              <motion.h2
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-['Cormorant_Garamond',serif] font-medium text-[36px] sm:text-[44px] leading-[1.08] text-[#EAE5DB]"
              >
                Discuter d'une opportunité
              </motion.h2>

              <motion.p
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-['Jost',sans-serif] text-[16px] font-light text-[#EAE5DB]/80 leading-relaxed"
              >
                Nous sommes toujours à l'écoute d'opportunités d'acquisition d'immeubles commerciaux et multi-résidentiels correspondant à nos critères d'investissement.
              </motion.p>

              {/* Direct Contact Details */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex flex-col gap-4 pt-4 border-t border-[#EAE5DB]/15 mt-2"
              >
                <div className="kit-card p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-[2px] bg-[#C98B3B]/15 border border-[#C98B3B]/40 flex items-center justify-center shrink-0 text-[#C98B3B]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#C98B3B] block">
                      Bureau principal
                    </span>
                    <span className="font-['Jost',sans-serif] text-[14px] text-[#EAE5DB] font-light mt-0.5 block">
                      Montréal, Québec, Canada
                    </span>
                  </div>
                </div>

                <div className="kit-card p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-[2px] bg-[#C98B3B]/15 border border-[#C98B3B]/40 flex items-center justify-center shrink-0 text-[#C98B3B]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#C98B3B] block">
                      Courriel d'investissement
                    </span>
                    <a
                      href="#contact"
                      className="font-['Jost',sans-serif] text-[14px] text-[#EAE5DB] hover:text-[#C98B3B] transition-colors font-light mt-0.5 block"
                    >
                      
                    </a>
                  </div>
                </div>

                <div className="kit-card p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-[2px] bg-[#C98B3B]/15 border border-[#C98B3B]/40 flex items-center justify-center shrink-0 text-[#C98B3B]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#C98B3B] block">
                      Téléphone
                    </span>
                    <span className="font-['EB_Garamond',serif] font-medium text-base text-[#EAE5DB] chiffre block mt-0.5">
                      
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-7">
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="kit-card p-8 sm:p-10 shadow-2xl"
              >
                <h3 className="font-['Cormorant_Garamond',serif] font-medium text-[26px] text-[#EAE5DB] mb-2">
                  Formulaire de contact
                </h3>
                <p className="font-['Jost',sans-serif] text-[13px] text-[#5A4A3F] font-light mb-8">
                  Remplissez ce formulaire et un membre de notre équipe d'investissement vous répondra rapidement.
                </p>

                {form.sent ? (
                  <div className="bg-[#C98B3B]/10 border border-[#C98B3B] p-6 rounded-[2px] flex items-center gap-4 text-[#EAE5DB]">
                    <CheckCircle2 className="w-6 h-6 text-[#C98B3B] shrink-0" />
                    <div>
                      <h4 className="font-['Cormorant_Garamond',serif] font-semibold text-lg text-[#C98B3B]">
                        Message transmis avec succès
                      </h4>
                      <p className="font-['Jost',sans-serif] text-[13px] font-light text-[#EAE5DB]/90 mt-1">
                        Merci d'avoir contacté Maplestone Real Estate Investment. Nous traiterons votre demande en toute confidentialité.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={form.onSubmit} className="flex flex-col gap-6">
                    {form.honeypot}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#EAE5DB]/80">
                          Nom complet *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          placeholder="Jean Tremblay"
                          className="bg-[#030C10]/80 border border-[#EAE5DB]/20 rounded-[2px] px-4 py-3 font-['Jost',sans-serif] text-[14px] text-[#EAE5DB] placeholder-[#5A4A3F] focus:outline-none focus:border-[#C98B3B] transition-colors"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#EAE5DB]/80">
                          Courriel *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          placeholder=""
                          className="bg-[#030C10]/80 border border-[#EAE5DB]/20 rounded-[2px] px-4 py-3 font-['Jost',sans-serif] text-[14px] text-[#EAE5DB] placeholder-[#5A4A3F] focus:outline-none focus:border-[#C98B3B] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="phone" className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#EAE5DB]/80">
                          Téléphone
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          placeholder=""
                          className="bg-[#030C10]/80 border border-[#EAE5DB]/20 rounded-[2px] px-4 py-3 font-['Jost',sans-serif] text-[14px] text-[#EAE5DB] placeholder-[#5A4A3F] focus:outline-none focus:border-[#C98B3B] transition-colors"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="subject" className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#EAE5DB]/80">
                          Objet de la demande
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          className="bg-[#030C10]/80 border border-[#EAE5DB]/20 rounded-[2px] px-4 py-3 font-['Jost',sans-serif] text-[14px] text-[#EAE5DB] focus:outline-none focus:border-[#C98B3B] transition-colors"
                        >
                          <option value="acquisition">Proposition d'immeuble à acquérir</option>
                          <option value="partnership">Partenariat d'investissement</option>
                          <option value="information">Demande d'information générale</option>
                          <option value="other">Autre sujet</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#EAE5DB]/80">
                        Message ou détails de la propriété *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        required
                        placeholder="Veuillez préciser la localisation, la superficie et la nature de votre demande..."
                        className="bg-[#030C10]/80 border border-[#EAE5DB]/20 rounded-[2px] px-4 py-3 font-['Jost',sans-serif] text-[14px] text-[#EAE5DB] placeholder-[#5A4A3F] focus:outline-none focus:border-[#C98B3B] transition-colors resize-none"
                      />
                    </div>

                    {form.failed && (
                      <div className="bg-[#8E2A22]/20 border border-[#8E2A22] p-4 rounded-[2px] flex items-center gap-3 text-[#EAE5DB]">
                        <AlertCircle className="w-5 h-5 text-[#8E2A22] shrink-0" />
                        <span className="font-['Jost',sans-serif] text-[13px]">{form.error || "Une erreur est survenue."}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={form.sending}
                      className="btn-primary mt-2 w-full sm:w-auto self-start"
                    >
                      <span className="btn-label">{form.sending ? "Transmission..." : "Envoyer la demande"}</span>
                      <Send className="w-4 h-4 ml-1" />
                    </button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
