import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Plataforma", href: "#plataforma" },
    { label: "Módulos", href: "#modulos" },
    { label: "Preços", href: "#precos" },
    { label: "Como Funciona", href: "#como-funciona" },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-strong shadow-lg shadow-black/40" : "bg-transparent"
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 relative">
            <div className="absolute inset-0 rounded bg-[#00c6ff]/20 border border-[#00c6ff]/40 glow-cyan-sm flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 1L1 5v6l7 4 7-4V5L8 1z" stroke="#00c6ff" strokeWidth="1.5" fill="none"/>
                <circle cx="8" cy="8" r="2" fill="#00c6ff"/>
              </svg>
            </div>
          </div>
          <span className="font-['Syne'] font-700 text-lg tracking-tight text-white">
            Politi<span className="gradient-text">kos</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[#4a7a9b] hover:text-[#00c6ff] transition-colors text-sm font-medium font-['DM_Sans']"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a href="#demo" className="btn-outline px-4 py-2 rounded text-sm">
            Ver Demo
          </a>
          <a href="#precos" className="btn-primary px-5 py-2 rounded text-sm">
            Solicitar Acesso
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-[#00c6ff]"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-strong border-t border-[#0d1f35]"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-[#e8f4ff] text-base font-medium py-1"
                >
                  {l.label}
                </a>
              ))}
              <a href="#precos" className="btn-primary px-5 py-2.5 rounded text-sm text-center mt-2">
                Solicitar Acesso
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
