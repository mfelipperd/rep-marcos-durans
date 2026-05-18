"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWA from "@/components/FloatingWA";
import CatalogCard from "@/components/CatalogCard";
import { ArrowLeft, MessageCircle, FileDown, ShieldCheck, ChefHat, Sparkles, Cake } from "lucide-react";
import { getWhatsAppLink } from "@/utils/whatsapp";

export default function CelebratePage() {
  const [activeCategory, setActiveCategory] = useState<"todos" | "silicone" | "bicos" | "decoracao">("todos");

  // Lista de produtos representativos que transformam o catálogo em site
  const products = [
    {
      id: 1,
      title: "Moldes de Silicone Profissional Celebrate",
      category: "silicone",
      spec: "100% Silicone de Grau Alimentício | Resistência: -40°C a 240°C",
      description: "Moldes com designs exclusivos e texturas de alta definição. Antiaderentes, fáceis de desmoldar e ideais para pasta americana, chocolate e biscuit.",
      waMessage: "Olá! Gostaria de receber os modelos disponíveis e a tabela de preços dos Moldes de Silicone Profissionais da Celebrate."
    },
    {
      id: 2,
      title: "Bicos de Confeitar em Aço Inox Sem Emenda",
      category: "bicos",
      spec: "Aço Inox AISI 304 | Sem Costura / Emenda",
      description: "Bicos profissionais de alta precisão que garantem decorações limpas e sem marcas. Disponíveis em kits ou individuais (pitanga, babado, folha, pétala).",
      waMessage: "Olá! Gostaria de saber mais sobre as condições de faturamento para os Bicos de Confeitar Inox Sem Emenda da Celebrate."
    },
    {
      id: 3,
      title: "Pó Decorativo e Glitter Comestível Celebrate",
      category: "decoracao",
      spec: "Potes de 3g a 5g | Atóxicos | Diversas Cores Cintilantes",
      description: "Garante um brilho glamouroso e acabamento perfeito em bolos, doces finos e bombons. O mais requisitado pelos grandes cake designers.",
      waMessage: "Olá! Tenho interesse na linha de Glitters Comestíveis e Pós Decorativos da Celebrate. Gostaria de solicitar a tabela de cores."
    },
    {
      id: 4,
      title: "Mangas de Confeitar Descartáveis Premium",
      category: "bicos",
      spec: "Material: PEAD Antiderrapante | Tamanhos: P, M, G",
      description: "Mangas super resistentes que não estouram com coberturas mais densas. Textura externa antiderrapante que melhora a pegada e precisão do confeiteiro.",
      waMessage: "Olá! Tenho interesse nas Mangas de Confeitar Descartáveis Celebrate. Qual a embalagem mínima para atacado?"
    },
    {
      id: 5,
      title: "Moldes de Silicone para Renda Flexível",
      category: "silicone",
      spec: "Renda de Açúcar Extra Fina",
      description: "Crie rendas comestíveis sofisticadas e ultra detalhadas para bolos de casamento de luxo. Flexibilidade incomparável na desmoldagem.",
      waMessage: "Olá! Gostaria de saber mais sobre os moldes de Silicone para Renda Flexível da Celebrate. Poderia enviar fotos e preços?"
    },
    {
      id: 6,
      title: "Espátulas de Textura Inox para Alisamento",
      category: "decoracao",
      spec: "Aço Inox polido com desenhos de textura dupla",
      description: "Garanta bolos com quinas perfeitas e texturas espatuladas retas e uniformes. Resistência profissional que não deforma.",
      waMessage: "Olá! Tenho interesse nas Espátulas de Textura em Inox da Celebrate. Gostaria de cotar o jogo completo."
    }
  ];

  // Filtrar produtos baseados nas escolhas de abas
  const filteredProducts = products.filter((product) => {
    return activeCategory === "todos" || product.category === activeCategory;
  });

  return (
    <>
      <Navbar />

      {/* Hero da Marca */}
      <section className="relative pt-36 pb-20 bg-linear-to-b from-[#fffaf0] to-white overflow-hidden">
        {/* Elemento de design sutil rosa */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#fdf2f8] -skew-x-12 origin-top-right -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <Link 
              href="/" 
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-amber-700 transition-colors uppercase tracking-wider mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Voltar ao Início
            </Link>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-celebrate-secondary/10 text-celebrate-secondary font-heading text-xs font-bold uppercase tracking-wider">
              Confeitaria & Decoração
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Universo <span className="text-celebrate-secondary">Celebrate</span>: Arte na Cozinha
            </h1>
            
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              A **Brilhart Celebrate** é pioneira e referência nacional em ferramentas de alta performance para confeitaria artística. Atendemos lojas de artigos de festa, distribuidores e atacadistas de panificação com moldes de silicone, bicos profissionais e insumos de altíssimo giro.
            </p>

            {/* CTAs rápidos da marca */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={getWhatsAppLink("celebrate")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-heading text-sm font-extrabold bg-celebrate-primary hover:bg-celebrate-primary/95 text-white shadow-md transition-colors"
              >
                <MessageCircle className="w-4.5 h-4.5 fill-current text-white" />
                Negociar com Fábrica
              </a>
              <a
                href="#catalogos"
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-heading text-sm font-extrabold border-2 border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <FileDown className="w-4.5 h-4.5 text-slate-500" />
                Baixar Catálogo PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Seção do Catálogo para Download */}
      <section id="catalogos" className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-2xl mx-auto text-center mb-16 space-y-3">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
              Catálogo Oficial Celebrate
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              Tenha acesso completo a toda a linha de moldes, bicos, pós decorativos e mangas descartáveis em alta resolução.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <CatalogCard
              title="Catálogo Brilhart Celebrate Completo"
              description="A maior coleção brasileira de moldes de silicone de grau alimentício, cortadores de metal, pós decorativos cintilantes e bicos profissionais sem costura. Perfeito para abastecer lojas de confeitaria artística e artigos de festas."
              imageUrl="/images/celebrate.png"
              pdfUrl="/catalogs/catalogo_celebrate.pdf"
              whatsappMessageKey="catalogCelebrate"
              brandName="Celebrate Confeitaria"
              badgeClass="bg-celebrate-secondary"
            />
          </div>
        </div>
      </section>

      {/* Catálogo Interativo Navegável */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Cabeçalho */}
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <span className="text-celebrate-secondary font-heading text-xs font-extrabold uppercase tracking-widest block">Showcase Interativo</span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Explore os maiores sucessos da confeitaria
              </h2>
            </div>
            
            {/* Categorias - Mobile First Swipeable Layout */}
            <div className="flex gap-2 bg-slate-100 p-1.5 rounded-2xl shrink-0 w-full sm:w-auto overflow-x-auto no-scrollbar">
              <button
                onClick={() => setActiveCategory("todos")}
                className={`py-2 px-4 rounded-xl font-heading text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  activeCategory === "todos" 
                    ? "bg-white text-slate-950 shadow-sm" 
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Tudo
              </button>
              <button
                onClick={() => setActiveCategory("silicone")}
                className={`py-2 px-4 rounded-xl font-heading text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  activeCategory === "silicone" 
                    ? "bg-celebrate-primary text-white shadow-sm" 
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Silicone
              </button>
              <button
                onClick={() => setActiveCategory("bicos")}
                className={`py-2 px-4 rounded-xl font-heading text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  activeCategory === "bicos" 
                    ? "bg-celebrate-primary text-white shadow-sm" 
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Bicos & Mangas
              </button>
              <button
                onClick={() => setActiveCategory("decoracao")}
                className={`py-2 px-4 rounded-xl font-heading text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  activeCategory === "decoracao" 
                    ? "bg-celebrate-primary text-white shadow-sm" 
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Brilhos & Acessórios
              </button>
            </div>
          </div>

          {/* Grid de Showcase Otimizado */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div 
                key={product.id}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-100 flex flex-col justify-between h-full hover:bg-white hover:shadow-xl transition-all duration-300 group"
              >
                <div className="space-y-4">
                  {/* Tags */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                      {product.category === "silicone" ? "Moldes" : product.category === "bicos" ? "Decoração" : "Insumos"}
                    </span>
                    <span className="text-[9px] uppercase font-extrabold tracking-widest px-2.5 py-1 rounded-md text-white bg-celebrate-secondary">
                      Celebrate
                    </span>
                  </div>

                  <h3 className="font-heading text-lg font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                    {product.title}
                  </h3>
                  
                  {/* Especificações Reais */}
                  <div className="text-xs font-bold text-slate-700 bg-amber-500/10 border border-amber-500/15 w-fit px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>{product.spec}</span>
                  </div>

                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6">
                  <a
                    href={getWhatsAppLink("general", product.waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-heading text-xs font-bold border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-all text-center"
                  >
                    <MessageCircle className="w-4 h-4 fill-current shrink-0" />
                    Cotar Atacado no WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Seção Comercial de Parceria Artística */}
      <section className="py-24 bg-[#0f172a] text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom_right,var(--tw-gradient-stops))] from-celebrate-primary/20 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <ChefHat className="w-12 h-12 mx-auto text-amber-500 animate-bounce" />
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Abasteça seu comércio de confeitaria direto de fábrica
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              Seja o distribuidor Celebrate na sua região ou tenha a linha completa em sua loja de festas. Garanta faturamento direto de fábrica com assessoria na montagem da grade inicial de produtos mais vendidos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-sm mx-auto">
              <a
                href={getWhatsAppLink("celebrate")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-heading text-sm font-extrabold bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors w-full sm:w-auto"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                Negociar Grade de Produtos
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWA />
    </>
  );
}
