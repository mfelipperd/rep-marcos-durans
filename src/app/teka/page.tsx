"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWA from "@/components/FloatingWA";
import CatalogCard from "@/components/CatalogCard";
import { ArrowLeft, MessageCircle, FileDown, ShieldCheck, Hotel, Sparkles, ChevronRight } from "lucide-react";
import { getWhatsAppLink } from "@/utils/whatsapp";

export default function TekaPage() {
  const [activeFilter, setActiveFilter] = useState<"todos" | "home" | "profiline">("todos");
  const [productCategory, setProductCategory] = useState<"todos" | "cama" | "banho" | "mesa">("todos");

  // Lista de produtos representativos que transformam o catálogo em site
  const products = [
    {
      id: 1,
      title: "Jogo de Cama Percal 180 Fios",
      line: "home",
      category: "cama",
      spec: "180 Fios | 60% Algodão / 40% Poliéster",
      description: "Linha de alta durabilidade e fácil de passar. Ideal para o enxoval diário familiar com toque suave e macio.",
      waMessage: "Olá! Gostaria de saber os tamanhos (casal/queen/king) e valores do Jogo de Cama Percal 180 Fios da Teka."
    },
    {
      id: 2,
      title: "Toalha de Banho Premium Teka Home",
      line: "home",
      category: "banho",
      spec: "Gramatura: 450 g/m² | 100% Algodão",
      description: "Altíssima absorção, fio penteado e cores sofisticadas que agregam elegância ao banheiro dos seus clientes.",
      waMessage: "Olá! Tenho interesse na Toalha de Banho Premium da Teka Home. Gostaria de receber a grade de cores e preços de atacado."
    },
    {
      id: 3,
      title: "Lençol Hoteleiro Profiline Percal 200 Fios",
      line: "profiline",
      category: "cama",
      spec: "200 Fios | 50% Algodão / 50% Poliéster | Tratamento Antipilling",
      description: "Projetado para suportar lavagens industriais constantes em hotéis e pousadas. Costuras reforçadas e toque nobre.",
      waMessage: "Olá! Preciso de um orçamento de lençóis de 200 fios da linha Teka Profiline para minha hospedagem. Poderia ajudar?"
    },
    {
      id: 4,
      title: "Toalha de Banho Hoteleira Profiline Roma",
      line: "profiline",
      category: "banho",
      spec: "Gramatura: 500 g/m² | Fio Retorcido | Costura Dupla",
      description: "Garante alta absorção e vida útil prolongada em lavagens agressivas de lavanderias profissionais de hotéis.",
      waMessage: "Olá! Gostaria de cotação para Toalha de Banho Roma Profiline da Teka em atacado para pousada."
    },
    {
      id: 5,
      title: "Toalha de Mesa Jacquard Imperial",
      line: "home",
      category: "mesa",
      spec: "Tecido Jacquard com tratamento semi-impermeável",
      description: "Praticidade e elegância para mesa posta. Repele líquidos e facilita a limpeza, ideal para restaurantes e lares refinados.",
      waMessage: "Olá! Tenho interesse nas toalhas de mesa Jacquard Imperial da Teka. Quais os tamanhos disponíveis e tabelas de fábrica?"
    },
    {
      id: 6,
      title: "Roupão Hoteleiro Soft Unissex",
      line: "profiline",
      category: "banho",
      spec: "Gramatura: 380 g/m² | Fio Retorcido Premium",
      description: "Conforto térmico incomparável para a saída de banho ou spa dos seus hóspedes. Modelagem ampla de hotel 5 estrelas.",
      waMessage: "Olá! Gostaria de valores de atacado do Roupão Hoteleiro Profiline Soft da Teka para revenda/uso comercial."
    }
  ];

  // Filtrar produtos baseados nas escolhas de abas e categorias
  const filteredProducts = products.filter((product) => {
    const matchesLine = activeFilter === "todos" || product.line === activeFilter;
    const matchesCategory = productCategory === "todos" || product.category === productCategory;
    return matchesLine && matchesCategory;
  });

  return (
    <>
      <Navbar />

      {/* Hero da Marca */}
      <section className="relative pt-36 pb-20 bg-linear-to-b from-slate-100 to-white overflow-hidden">
        {/* Elemento de design sutil azul */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-teka-bg -skew-x-12 origin-top-right -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <Link 
              href="/" 
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-amber-700 transition-colors uppercase tracking-wider mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Voltar ao Início
            </Link>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teka-primary/10 text-teka-primary font-heading text-xs font-bold uppercase tracking-wider">
              Cama, Mesa e Banho
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Universo <span className="text-teka-secondary">Teka</span>: Tradição e Maciez
            </h1>
            
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Com mais de um século de história, a **Teka** é uma das maiores fabricantes de artigos de cama, mesa e banho da América Latina. Oferecemos o enxoval perfeito para abastecer sua loja de varejo ou elevar o padrão de conforto de hotéis e pousadas com alta durabilidade comprovada.
            </p>

            {/* CTAs rápidos da marca */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={getWhatsAppLink("tekaHome")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-heading text-sm font-extrabold bg-teka-primary hover:bg-teka-secondary text-white shadow-md transition-colors"
              >
                <MessageCircle className="w-4.5 h-4.5 fill-current text-white" />
                Negociar com Fábrica
              </a>
              <a
                href="#catalogos"
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-heading text-sm font-extrabold border-2 border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <FileDown className="w-4.5 h-4.5 text-slate-500" />
                Baixar Catálogos PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Seção dos Catálogos para Download (Objetivo Comercial Principal) */}
      <section id="catalogos" className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-2xl mx-auto text-center mb-16 space-y-3">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
              Catálogos Oficiais Teka
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              Escolha a linha correspondente ao seu perfil comercial, baixe os arquivos em alta qualidade no celular e solicite tabelas comerciais.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* Catálogo 1: Teka Home */}
            <CatalogCard
              title="Catálogo Teka Home (Varejo)"
              description="A linha de enxovais premium focada no varejo doméstico. Traz jogos de cama com designs modernos, toalhas macias de fio penteado e belas linhas de mesa para abastecer lojas físicas e virtuais de enxovais."
              imageUrl="/images/teka_home.png"
              pdfUrl="/catalogs/catalogo_teka_home.pdf"
              whatsappMessageKey="catalogTeka"
              brandName="Teka Home"
              badgeClass="bg-teka-secondary"
            />

            {/* Catálogo 2: Teka Profiline */}
            <CatalogCard
              title="Catálogo Teka Profiline (Hoteleiro)"
              description="Desenvolvido sob rigor técnico para atender hotéis, pousadas, motéis e spas. Enxoval de cama e banho com costuras reforçadas, acabamentos de alta resistência a lavagens agressivas e máximo conforto dos hóspedes."
              imageUrl="/images/teka_profiline.png"
              pdfUrl="/catalogs/catalogo_teka_profiline.pdf"
              whatsappMessageKey="catalogTeka"
              brandName="Teka Profiline"
              badgeClass="bg-emerald-700"
            />

          </div>
        </div>
      </section>

      {/* Seção do Catálogo Interativo (Site Navegável & Mobile First) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Cabeçalho da Seção */}
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <span className="text-teka-secondary font-heading text-xs font-extrabold uppercase tracking-widest block">Showcase Interativo</span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Explore os principais destaques das linhas
              </h2>
            </div>
            
            {/* Alternador de Linha Principal (Home vs Profiline) */}
            <div className="flex bg-slate-100 p-1.5 rounded-2xl shrink-0 w-full sm:w-auto">
              <button
                onClick={() => { setActiveFilter("todos"); }}
                className={`grow sm:grow-0 py-2.5 px-6 rounded-xl font-heading text-xs font-bold uppercase tracking-wider transition-all ${
                  activeFilter === "todos" 
                    ? "bg-white text-slate-950 shadow-sm" 
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Todas Linhas
              </button>
              <button
                onClick={() => { setActiveFilter("home"); }}
                className={`grow sm:grow-0 py-2.5 px-6 rounded-xl font-heading text-xs font-bold uppercase tracking-wider transition-all ${
                  activeFilter === "home" 
                    ? "bg-teka-primary text-white shadow-sm" 
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Teka Home
              </button>
              <button
                onClick={() => { setActiveFilter("profiline"); }}
                className={`grow sm:grow-0 py-2.5 px-6 rounded-xl font-heading text-xs font-bold uppercase tracking-wider transition-all ${
                  activeFilter === "profiline" 
                    ? "bg-emerald-700 text-white shadow-sm" 
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Profiline (Hotéis)
              </button>
            </div>
          </div>

          {/* Filtros de Categoria (Cama, Mesa, Banho) - Mobile First Swipeable Layout */}
          <div className="flex gap-2.5 overflow-x-auto pb-4 mb-10 no-scrollbar select-none">
            <button
              onClick={() => setProductCategory("todos")}
              className={`py-2 px-5 rounded-full font-heading text-xs font-bold tracking-wide shrink-0 transition-all ${
                productCategory === "todos"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-800 border border-slate-200"
              }`}
            >
              Todos Produtos
            </button>
            <button
              onClick={() => setProductCategory("cama")}
              className={`py-2 px-5 rounded-full font-heading text-xs font-bold tracking-wide shrink-0 transition-all ${
                productCategory === "cama"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-800 border border-slate-200"
              }`}
            >
              Cama & Lençóis
            </button>
            <button
              onClick={() => setProductCategory("banho")}
              className={`py-2 px-5 rounded-full font-heading text-xs font-bold tracking-wide shrink-0 transition-all ${
                productCategory === "banho"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-800 border border-slate-200"
              }`}
            >
              Banho & Toalhas
            </button>
            <button
              onClick={() => setProductCategory("mesa")}
              className={`py-2 px-5 rounded-full font-heading text-xs font-bold tracking-wide shrink-0 transition-all ${
                productCategory === "mesa"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-800 border border-slate-200"
              }`}
            >
              Mesa Posta
            </button>
          </div>

          {/* Grid de Showcase Otimizado */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div 
                key={product.id}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-100 flex flex-col justify-between h-full hover:bg-white hover:shadow-xl transition-all duration-300 group"
              >
                <div className="space-y-4">
                  {/* Tags do Showcase */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                      {product.category}
                    </span>
                    <span className={`text-[9px] uppercase font-extrabold tracking-widest px-2.5 py-1 rounded-md text-white ${
                      product.line === "home" ? "bg-teka-secondary" : "bg-emerald-700"
                    }`}>
                      {product.line === "home" ? "Teka Home" : "Profiline"}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                    {product.title}
                  </h3>
                  
                  {/* Especificações Técnicas Reais */}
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

            {filteredProducts.length === 0 && (
              <div className="col-span-full py-16 text-center text-slate-400 space-y-4 border border-dashed border-slate-200 rounded-3xl">
                <Hotel className="w-12 h-12 mx-auto text-slate-300" />
                <p className="font-heading font-bold text-base">Nenhum produto encontrado com estes filtros.</p>
                <button 
                  onClick={() => { setActiveFilter("todos"); setProductCategory("todos"); }}
                  className="text-xs font-bold text-amber-600 hover:underline"
                >
                  Limpar todos os filtros
                </button>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* Seção de Fechamento de Hotelaria Especializada */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,var(--tw-gradient-stops))] from-teka-secondary/20 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Hotel className="w-12 h-12 mx-auto text-amber-500" />
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Precisa equipar sua pousada, hotel ou motel?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              A linha **Teka Profiline** atende enxovais corporativos de alto padrão com faturamento direto da fábrica. Descontos escalonados baseados na quantidade de leitos e assessoria comercial qualificada.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-sm mx-auto">
              <a
                href={getWhatsAppLink("tekaProfiline")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-heading text-sm font-extrabold bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors w-full sm:w-auto"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                Solicitar Cotação Hoteleira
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
