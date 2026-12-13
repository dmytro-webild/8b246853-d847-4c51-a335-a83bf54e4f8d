import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import MaplestoneLogo from "@/components/ui/MaplestoneLogo";
import { ArrowUpRight, Menu, X } from "lucide-react";

export default function NavbarMaplestone() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (latest > 120 && latest > prev) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const links = [
    { text: "Portefeuille", href: "#portefeuille" },
    { text: "Performances", href: "#performances" },
    { text: "Stratégie", href: "#strategie" },
    { text: "À propos", href: "#apropos" },
    { text: "Contact", href: "#contact" },
  ];

  return (
    <>
      <motion.header
        animate={{ y: hidden && !open ? "-110%" : "0%" }}
        transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          open ? "bg-[#030C10]" : "bg-[#030C10]/80 backdrop-blur-md border-b border-[#EAE5DB]/10"
        }`}
      >
        <div className="w-[var(--container)] mx-auto py-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="inline-flex items-center gap-2 group focus:outline-none">
            <MaplestoneLogo variant="horizontal" symbolColor="#8E2A22" />
          </a>

          {/* Desktop Navigation Links */}
          <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.text}
                href={link.href}
                className="btn-link text-[12px] text-[#EAE5DB]/80 hover:text-[#C98B3B]"
              >
                {link.text}
              </a>
            ))}
          </nav>

          {/* Desktop Action CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a href="#contact" className="btn-primary">
              <span className="btn-label">Nous joindre</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen(!open)}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-[#EAE5DB]/20 text-[#EAE5DB] hover:bg-[#EAE5DB]/10 transition-colors"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-0 z-40 bg-[#030C10] flex flex-col pt-24 pb-8 px-[var(--gutter)] text-[#EAE5DB]"
          >
            <div className="w-[var(--container)] mx-auto flex flex-col justify-between h-full">
              <ul className="flex flex-col gap-4 overflow-y-auto pt-4">
                {links.map((link, idx) => (
                  <motion.li
                    key={link.text}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + idx * 0.05, duration: 0.5 }}
                    className="border-b border-[#EAE5DB]/10 pb-3"
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between group"
                    >
                      <span className="font-['Cormorant_Garamond',serif] text-3xl font-medium text-[#EAE5DB] group-hover:text-[#C98B3B] transition-colors">
                        {link.text}
                      </span>
                      <span className="font-mono text-xs text-[#5A4A3F]">0{idx + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="pt-8 flex flex-col gap-4 border-t border-[#EAE5DB]/10 mt-auto">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="btn-primary w-full text-center"
                >
                  <span className="btn-label">Nous joindre</span>
                </a>
                <p className="font-mono text-[11px] text-[#5A4A3F] uppercase tracking-widest text-center">
                  Maplestone Real Estate Investment
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
