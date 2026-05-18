"use client";

import Image from "next/image";
import { Download, MessageCircle, FileText } from "lucide-react";
import { getWhatsAppLink } from "@/utils/whatsapp";

interface CatalogCardProps {
  title: string;
  description: string;
  imageUrl: string;
  pdfUrl: string;
  whatsappMessageKey: "catalogTeka" | "catalogCelebrate";
  brandName: string;
  badgeClass: string; // Classes do Tailwind para personalizar a cor do badge
}

export default function CatalogCard({
  title,
  description,
  imageUrl,
  pdfUrl,
  whatsappMessageKey,
  brandName,
  badgeClass,
}: CatalogCardProps) {
  const whatsappLink = getWhatsAppLink(whatsappMessageKey);

  return (
    <div className="bg-white rounded-3xl border border-slate-100/80 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group">
      
      {/* Container da Imagem com Overlays */}
      <div className="relative h-60 w-full bg-slate-100 overflow-hidden shrink-0">
        <img
          src={imageUrl}
          alt={`Capa do catálogo ${title}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950/60 via-transparent to-transparent opacity-80" />
        
        {/* Badge da Marca */}
        <div className={`absolute top-4 left-4 px-3.5 py-1.5 rounded-xl font-heading text-[10px] font-extrabold uppercase tracking-widest shadow-md text-white ${badgeClass}`}>
          {brandName}
        </div>
      </div>

      {/* Conteúdo Informativo */}
      <div className="p-6 sm:p-8 flex flex-col grow">
        <div className="flex items-center gap-2 mb-3">
          <FileText className="w-5 h-5 text-amber-500" />
          <h3 className="font-heading text-lg sm:text-xl font-extrabold text-slate-900 group-hover:text-amber-700 transition-colors">
            {title}
          </h3>
        </div>
        
        <p className="text-sm leading-relaxed text-slate-500 grow mb-8">
          {description}
        </p>

        {/* Ações de Download e WhatsApp */}
        <div className="space-y-3 mt-auto">
          {/* Botão de Download */}
          <a
            href={pdfUrl}
            download
            className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-2xl font-heading text-sm font-extrabold bg-slate-900 text-white shadow-md hover:bg-slate-800 active:scale-98 transition-all duration-200"
          >
            <Download className="w-4 h-4" />
            Baixar Catálogo (PDF)
          </a>

          {/* Botão de WhatsApp */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-2xl font-heading text-sm font-extrabold border-2 border-emerald-500/80 text-emerald-600 hover:bg-emerald-500/5 active:scale-98 transition-all duration-200"
          >
            <MessageCircle className="w-4.5 h-4.5 fill-current text-emerald-600" />
            Fazer Pedido / Tabela de Preços
          </a>
        </div>
      </div>
    </div>
  );
}
