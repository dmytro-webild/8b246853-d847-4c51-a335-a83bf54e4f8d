import MaplestoneLogo from "@/components/ui/MaplestoneLogo";

export default function FooterMaplestone() {
  return (
    <footer className="relative pb-[var(--gutter)] pt-[clamp(2.5rem,1.8rem+2.8vw,3rem)] text-[#EAE5DB]">
      <div className="w-[var(--container)] mx-auto">
        <div className="kit-glass p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)] flex flex-col gap-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#EAE5DB]/10">
            {/* Brand & Signature Column */}
            <div className="md:col-span-5 flex flex-col items-start gap-4">
              <MaplestoneLogo variant="horizontal" symbolColor="#8E2A22" />
              <p className="font-['Cormorant_Garamond',serif] italic text-xl text-[#C98B3B] mt-1">
                Rooted here. Built to last.
              </p>
              <p className="font-['Jost',sans-serif] text-[13px] font-light text-[#EAE5DB]/75 leading-relaxed max-w-md">
                Nous acquérons des immeubles commerciaux et multi-résidentiels d'exception et les gardons longtemps. Investissement patrimonial axé sur la précision et la création de valeur durable.
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3 flex flex-col gap-3">
              <h4 className="font-mono text-[11px] font-medium tracking-[0.3em] uppercase text-[#C98B3B]">
                Navigation
              </h4>
              <ul className="flex flex-col gap-2.5 mt-1 font-['Jost',sans-serif] text-[13px] font-light text-[#EAE5DB]/80">
                <li>
                  <a href="#portefeuille" className="hover:text-[#C98B3B] transition-colors">
                    Portefeuille d'immeubles
                  </a>
                </li>
                <li>
                  <a href="#performances" className="hover:text-[#C98B3B] transition-colors">
                    Performances financières
                  </a>
                </li>
                <li>
                  <a href="#strategie" className="hover:text-[#C98B3B] transition-colors">
                    Stratégie d'acquisition
                  </a>
                </li>
                <li>
                  <a href="#apropos" className="hover:text-[#C98B3B] transition-colors">
                    Notre philosophie
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#C98B3B] transition-colors">
                    Nous joindre
                  </a>
                </li>
              </ul>
            </div>

            {/* Financial Metrics Summary Card */}
            <div className="md:col-span-4 flex flex-col gap-3">
              <h4 className="font-mono text-[11px] font-medium tracking-[0.3em] uppercase text-[#C98B3B]">
                Faits saillants
              </h4>
              <div className="kit-card p-5 flex flex-col gap-3 mt-1">
                <div className="flex justify-between items-baseline border-b border-[#EAE5DB]/10 pb-2">
                  <span className="font-mono text-[10px] text-[#5A4A3F] uppercase">Valeur du portefeuille</span>
                  <span className="font-['EB_Garamond',serif] font-medium text-lg text-[#EAE5DB] chiffre">14 250 000 $</span>
                </div>
                <div className="flex justify-between items-baseline border-b border-[#EAE5DB]/10 pb-2">
                  <span className="font-mono text-[10px] text-[#5A4A3F] uppercase">Revenus bruts potentiels</span>
                  <span className="font-['EB_Garamond',serif] font-medium text-base text-[#EAE5DB] chiffre">1 284 600 $</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="font-mono text-[10px] text-[#5A4A3F] uppercase">Taux de capitalisation</span>
                  <span className="font-['EB_Garamond',serif] font-medium text-base text-[#C98B3B] chiffre">5,75 %</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] uppercase leading-[1.5] text-[#5A4A3F]">
            <div>
              © 2026 Maplestone Real Estate Investment. Tous droits réservés.
            </div>
            <div className="flex items-center gap-4">
              <span>Guide d'identité V-2026</span>
              <span className="w-1 h-1 rounded-full bg-[#C98B3B]" />
              <span className="normal-case italic text-[#EAE5DB]/60 font-['Cormorant_Garamond',serif]">Enraciné ici. Bâti pour durer.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
