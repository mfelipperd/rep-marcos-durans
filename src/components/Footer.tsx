import Link from "next/link";
import { Mail, Phone, MapPin, Download, Globe, ShieldCheck } from "lucide-react";
import { getWhatsAppLink } from "@/utils/whatsapp";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f172a] text-[#94a3b8] pt-20 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Coluna 1: Sobre o Representante */}
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-amber-500 flex items-center justify-center text-slate-900 font-bold text-lg">
                MD
              </div>
              <span className="font-heading text-lg font-extrabold tracking-tight text-white">
                Marcos Durans Representações
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Conectando lojistas, hotéis e indústrias às melhores marcas nacionais. Representação comercial exclusiva com faturamento direto da fábrica e assessoria comercial integral.
            </p>
            <div className="flex items-center gap-2 text-xs text-amber-500 font-semibold bg-amber-500/10 w-fit px-3 py-1 rounded-full">
              <ShieldCheck className="w-4.5 h-4.5" />
              Representante Oficial Registrado
            </div>
          </div>

          {/* Coluna 2: Marcas Representadas */}
          <div>
            <h3 className="font-heading text-sm font-bold text-white uppercase tracking-wider mb-6">
              Marcas Representadas
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link href="/teka" className="hover:text-amber-500 transition-colors flex flex-col">
                  <span className="font-semibold text-slate-300">Teka Cama, Mesa e Banho</span>
                  <span className="text-xs text-slate-500">Linha Home & Profiline (Hoteleira)</span>
                </Link>
              </li>
              <li>
                <Link href="/celebrate" className="hover:text-amber-500 transition-colors flex flex-col">
                  <span className="font-semibold text-slate-300">Brilhart Celebrate</span>
                  <span className="text-xs text-slate-500">Utensílios de Confeitaria Profissional</span>
                </Link>
              </li>
              <li className="text-xs text-slate-500 italic border-t border-slate-800 pt-3">
                Mais marcas em breve (setor alimentício)
              </li>
            </ul>
          </div>

          {/* Coluna 3: Acesso Rápido / Downloads */}
          <div>
            <h3 className="font-heading text-sm font-bold text-white uppercase tracking-wider mb-6">
              Catálogos Digitais
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a 
                  href="/catalogs/catalogo_teka_home.pdf" 
                  download 
                  className="hover:text-amber-500 transition-colors flex items-center gap-2 group"
                >
                  <Download className="w-4 h-4 text-slate-500 group-hover:text-amber-500 transition-colors" />
                  Catálogo Teka Home (PDF)
                </a>
              </li>
              <li>
                <a 
                  href="/catalogs/catalogo_teka_profiline.pdf" 
                  download 
                  className="hover:text-amber-500 transition-colors flex items-center gap-2 group"
                >
                  <Download className="w-4 h-4 text-slate-500 group-hover:text-amber-500 transition-colors" />
                  Catálogo Teka Profiline (PDF)
                </a>
              </li>
              <li>
                <a 
                  href="/catalogs/catalogo_celebrate.pdf" 
                  download 
                  className="hover:text-amber-500 transition-colors flex items-center gap-2 group"
                >
                  <Download className="w-4 h-4 text-slate-500 group-hover:text-amber-500 transition-colors" />
                  Catálogo Celebrate (PDF)
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 4: Canais de Contato */}
          <div>
            <h3 className="font-heading text-sm font-bold text-white uppercase tracking-wider mb-6">
              Atendimento Direto
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <span className="text-slate-400">
                  São Paulo - SP<br />
                  <span className="text-xs text-slate-500">Atendimento presencial sob agendamento</span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-500 shrink-0" />
                <a href="mailto:contato@marcosdurans.com.br" className="hover:text-amber-500 transition-colors">
                  contato@marcosdurans.com.br
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-500 shrink-0" />
                <a href={getWhatsAppLink("general")} target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors">
                  +55 (11) 99999-9999
                </a>
              </li>
            </ul>
          </div>

        </div>

        <hr className="border-slate-800 mb-8" />

        {/* Rodapé inferior com aviso de LGPD e Direitos */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {currentYear} Marcos Durans Representações. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 transition-colors cursor-pointer">Política de Privacidade</span>
            <span className="hover:text-slate-400 transition-colors cursor-pointer">Conformidade LGPD</span>
            <div className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" />
              <span>Desenvolvido para Excelência</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
