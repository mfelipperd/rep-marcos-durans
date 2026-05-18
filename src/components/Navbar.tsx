"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Layers, ShieldCheck } from "lucide-react";
import { getWhatsAppLink } from "@/utils/whatsapp";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Efeito de rolagem para aplicar efeito de vidro (glassmorphism)
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Início", href: "/" },
    { name: "Linha Teka (Enxovais)", href: "/teka" },
    { name: "Celebrate (Confeitaria)", href: "/celebrate" },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "glass shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Nome Comercial */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-amber-500 font-bold text-xl group-hover:scale-105 transition-transform">
              MD
            </div>
            <div>
              <span className="block font-heading text-lg font-extrabold tracking-tight text-slate-900 group-hover:text-amber-700 transition-colors">
                Marcos Durans
              </span>
              <span className="block text-[10px] uppercase font-bold tracking-widest text-slate-500">
                Parceria Comercial de Confiança
              </span>
            </div>
          </Link>

          {/* Navegação Desktop */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative font-heading text-sm font-semibold tracking-wide transition-all duration-200 hover:text-amber-700 ${
                    active ? "text-amber-700 font-bold" : "text-slate-700"
                  }`}
                >
                  {link.name}
                  {active && (
                    <span className="absolute bottom-[-6px] left-0 w-full h-[2px] bg-amber-500 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA Desktop WhatsApp */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={getWhatsAppLink("general")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-heading text-sm font-bold bg-slate-900 text-white shadow-md hover:bg-slate-800 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
            >
              <Phone className="w-4 h-4 text-emerald-400 fill-emerald-400" />
              Falar com Representante
            </a>
          </div>

          {/* Botão Menu Mobile */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile Fly-out */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-100 overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100 py-6" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-4 space-y-4">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-xl font-heading font-bold text-base transition-colors ${
                  active
                    ? "bg-slate-100 text-amber-700"
                    : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          
          <hr className="border-slate-100 my-4" />

          <a
            href={getWhatsAppLink("general")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-3 w-full px-5 py-3 rounded-xl font-heading font-extrabold text-base bg-emerald-600 text-white shadow-md hover:bg-emerald-500 transition-colors"
          >
            <Phone className="w-5 h-5 fill-white text-emerald-600" />
            Atendimento no WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
