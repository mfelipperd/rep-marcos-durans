"use client";

import { usePathname } from "next/navigation";
import { getWhatsAppLink } from "@/utils/whatsapp";

export default function FloatingWA() {
  const pathname = usePathname();

  let messageKey: "general" | "tekaHome" | "tekaProfiline" | "celebrate" = "general";
  let tooltipText = "Como posso ajudar você hoje?";

  if (pathname.includes("/teka")) {
    messageKey = "tekaHome";
    tooltipText = "Falar com Representante Teka";
  } else if (pathname.includes("/celebrate")) {
    messageKey = "celebrate";
    tooltipText = "Consultar Catálogo Celebrate";
  }

  const link = getWhatsAppLink(messageKey);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 select-none">
      
      {/* Tooltip flutuante elegante que surge no hover */}
      <div className="hidden sm:block opacity-0 translate-y-2 translate-x-2 pointer-events-none group-hover:pointer-events-auto group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300 shadow-lg px-4 py-2.5 rounded-xl text-xs font-heading font-extrabold text-slate-800 bg-white border border-slate-100 max-w-xs">
        <span className="block text-[9px] uppercase tracking-wider text-slate-400 font-bold mb-0.5">Suporte Direto</span>
        {tooltipText}
      </div>

      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="peer group w-14 h-14 bg-emerald-500 hover:bg-emerald-400 text-white rounded-2xl flex items-center justify-center shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all duration-300 hover:scale-108 active:scale-95 relative"
        aria-label="Contato WhatsApp"
      >
        {/* Efeito de radar pulsante suave */}
        <span className="absolute inset-0 rounded-2xl bg-emerald-500 animate-ping opacity-35 -z-10" />
        
        {/* Ícone oficial do WhatsApp vetorizado */}
        <svg
          className="w-7 h-7 fill-white"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.588 2.029 14.12 1.002 11.5 1.002c-5.448 0-9.877 4.373-9.882 9.8.001 1.65.432 3.261 1.25 4.693l-.97 3.543 3.659-.96zm11.367-6.406c-.33-.165-1.951-.963-2.251-1.07-.3-.108-.518-.163-.737.163-.219.327-.849 1.07-1.041 1.29-.192.217-.384.243-.715.078-.33-.165-1.393-.513-2.653-1.637-1-.893-1.676-1.997-1.873-2.327-.196-.33-.021-.508.143-.672.149-.147.33-.385.495-.578.166-.193.22-.33.33-.55.11-.22.056-.413-.028-.578-.083-.166-.737-1.777-1.011-2.434-.267-.64-.539-.553-.736-.563-.19-.01-.409-.012-.627-.012-.219 0-.575.083-.876.413-.3.33-1.15 1.127-1.15 2.75 0 1.62 1.18 3.19 1.34 3.41.164.22 2.322 3.546 5.625 4.975.785.34 1.398.543 1.877.697.79.25 1.51.214 2.079.129.635-.095 1.951-.797 2.225-1.567.274-.769.274-1.43.192-1.567-.082-.138-.3-.219-.63-.384z" />
        </svg>
      </a>

      {/* Script para espelhar a classe de hover também no peer-hover do link */}
      <style jsx>{`
        .peer:hover + div {
          opacity: 1;
          transform: translate(0, 0);
          pointer-events: auto;
        }
      `}</style>
    </div>
  );
}
