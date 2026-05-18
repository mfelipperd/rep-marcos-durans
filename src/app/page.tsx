import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWA from "@/components/FloatingWA";
import { ArrowRight, CheckCircle2, ShieldCheck, Star, Users, Truck, MessageCircle, FileDown } from "lucide-react";
import { getWhatsAppLink } from "@/utils/whatsapp";

export default function Home() {
  const benefits = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-amber-500" />,
      title: "Faturamento Direto de Fábrica",
      description: "Segurança total no seu faturamento, com as mesmas condições, preços de tabela oficial e prazos direto da indústria."
    },
    {
      icon: <Truck className="w-8 h-8 text-amber-500" />,
      title: "Logística e Suporte Integrados",
      description: "Acompanhamento do seu pedido desde o faturamento até a entrega final na sua loja ou estabelecimento comercial."
    },
    {
      icon: <Users className="w-8 h-8 text-amber-500" />,
      title: "Atendimento Exclusivo para CNPJ",
      description: "Condições comerciais especiais de atacado desenhadas especificamente para atender revendas, lojistas e hotelaria."
    },
    {
      icon: <Star className="w-8 h-8 text-amber-500" />,
      title: "Marcas Líderes de Mercado",
      description: "Trabalhe com marcas consolidadas nacionalmente como Teka e Celebrate, garantindo alto giro e satisfação."
    }
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-24 pb-16 overflow-hidden">
        {/* Background Image with Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero.png"
            alt="Escritório comercial moderno"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-r from-slate-950 via-slate-900/90 to-slate-900/40" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl space-y-8">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 font-heading text-xs font-bold uppercase tracking-wider">
              <Star className="w-4 h-4 fill-current" />
              Representação Comercial de Alto Padrão
            </div>

            {/* Headline */}
            <h1 className="font-heading text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
              Conectando o seu negócio às <span className="text-amber-400">maiores indústrias</span> do Brasil.
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg leading-relaxed text-slate-300">
              Facilitamos as compras no atacado para o seu comércio ou rede hoteleira. Atendimento direto de fábrica com faturamento seguro, prazos oficiais e assessoria comercial qualificada de grandes marcas como **Teka** e **Brilhart Celebrate**.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href={getWhatsAppLink("general")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-heading text-sm font-extrabold bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-lg shadow-amber-500/10 hover:shadow-amber-500/25 transition-all duration-200 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5 fill-current text-slate-950" />
                Iniciar Negociação por WhatsApp
              </a>
              
              <a
                href="#marcas"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-heading text-sm font-extrabold bg-white/10 hover:bg-white/15 text-white border border-white/20 hover:border-white/35 backdrop-blur-sm transition-all duration-200"
              >
                Ver Marcas & Catálogos
                <ArrowRight className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Seção das Marcas (Core Showcase) */}
      <section id="marcas" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900">
              Marcas Parceiras Oficiais
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Trabalhamos com marcas referências nacionais em seus respectivos segmentos, garantindo as melhores condições e tabelas de fábrica para o seu CNPJ.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            
            {/* Card 1: Teka */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100/80 flex flex-col group">
              <div className="relative h-72 w-full overflow-hidden">
                <img
                  src="/images/teka_home.png"
                  alt="Enxoval Teka Cama Mesa Banho"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/70 via-slate-900/10 to-transparent" />
                <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-xl font-heading text-[10px] font-extrabold uppercase tracking-widest text-white bg-teka-primary/90 shadow-md">
                  Cama, Mesa & Banho
                </div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="font-heading text-2xl font-extrabold tracking-tight">Teka</h3>
                  <p className="text-xs text-slate-200">Tradição, durabilidade e sofisticação.</p>
                </div>
              </div>
              <div className="p-8 flex flex-col grow">
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  Referência na fabricação de enxovais no Brasil, a **Teka** oferece produtos de alta qualidade para o varejo (**Teka Home**) e a mais conceituada linha profissional de alta durabilidade para hotéis, pousadas, motéis e hospitais (**Teka Profiline**).
                </p>
                
                <ul className="space-y-2.5 mb-8 text-sm text-slate-600 font-medium">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Jogos de Cama em Percal de até 300 Fios</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Toalhas de Banho de Alta Gramatura e Absorção</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Enxoval Hoteleiro Profiline Resistente a Lavagem Industrial</li>
                </ul>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-auto">
                  <Link
                    href="/teka"
                    className="flex items-center justify-center gap-2 py-3 px-5 rounded-2xl font-heading text-sm font-extrabold bg-teka-primary text-white hover:bg-teka-secondary transition-colors text-center"
                  >
                    Ver Linha Teka
                    <ArrowRight className="w-4.5 h-4.5" />
                  </Link>
                  <a
                    href={getWhatsAppLink("tekaHome")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3 px-5 rounded-2xl font-heading text-sm font-extrabold border-2 border-emerald-500/80 text-emerald-600 hover:bg-emerald-500/5 transition-colors text-center"
                  >
                    <MessageCircle className="w-4.5 h-4.5 fill-current text-emerald-600" />
                    Negociar Teka
                  </a>
                </div>
              </div>
            </div>

            {/* Card 2: Celebrate */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100/80 flex flex-col group">
              <div className="relative h-72 w-full overflow-hidden">
                <img
                  src="/images/celebrate.png"
                  alt="Utensílios de Confeitaria Celebrate"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/70 via-slate-900/10 to-transparent" />
                <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-xl font-heading text-[10px] font-extrabold uppercase tracking-widest text-white bg-celebrate-primary/90 shadow-md">
                  Confeitaria Profissional
                </div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="font-heading text-2xl font-extrabold tracking-tight">Celebrate</h3>
                  <p className="text-xs text-slate-200">Criatividade, precisão e utensílios profissionais.</p>
                </div>
              </div>
              <div className="p-8 flex flex-col grow">
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  A **Brilhart Celebrate** é a maior especialista em produtos e ferramentas profissionais para cake design e confeitaria. Conta com uma linha invejável de moldes de silicone premium, bicos de confeitar em aço inox, pós decorativos brilhantes e ingredientes de qualidade indiscutível.
                </p>

                <ul className="space-y-2.5 mb-8 text-sm text-slate-600 font-medium">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Moldes de Silicone Profissional Exclusivos</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Bicos de Confeitar Profissionais sem Emenda</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Pós Cintilantes e Insumos para Decoração de Bolos</li>
                </ul>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-auto">
                  <Link
                    href="/celebrate"
                    className="flex items-center justify-center gap-2 py-3 px-5 rounded-2xl font-heading text-sm font-extrabold bg-celebrate-primary text-white hover:bg-celebrate-primary/90 transition-colors text-center"
                  >
                    Ver Linha Celebrate
                    <ArrowRight className="w-4.5 h-4.5" />
                  </Link>
                  <a
                    href={getWhatsAppLink("celebrate")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3 px-5 rounded-2xl font-heading text-sm font-extrabold border-2 border-emerald-500/80 text-emerald-600 hover:bg-emerald-500/5 transition-colors text-center"
                  >
                    <MessageCircle className="w-4.5 h-4.5 fill-current text-emerald-600" />
                    Negociar Celebrate
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Seção de Diferenciais / Benefícios */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 mb-16">
            <div className="max-w-xl space-y-4">
              <span className="text-amber-600 font-heading text-xs font-extrabold uppercase tracking-widest block">Benefícios do Atacado</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Vantagens de comprar direto com o representante comercial
              </h2>
            </div>
            <p className="text-slate-500 text-sm sm:text-base max-w-md leading-relaxed">
              Trabalhamos como canal direto de ligação entre a indústria e a sua empresa. Garantimos as mesmas tabelas de preços oficiais com assessoria local dedicada.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, idx) => (
              <div 
                key={idx} 
                className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
              >
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center mb-6">
                  {benefit.icon}
                </div>
                <h3 className="font-heading text-lg font-bold text-slate-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed grow">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Seção de CTA de Download / Conversão rápida */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-slate-950/40 border border-slate-800 rounded-3xl p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="max-w-2xl space-y-4 text-center lg:text-left">
              <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Gostaria de consultar as tabelas comerciais de imediato?
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Baixe os catálogos completos com todas as fotos e linhas de produtos de cada marca em PDF e analise a melhor opção para a sua loja ou hotel.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full lg:w-auto">
              <Link
                href="/teka"
                className="flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl font-heading text-sm font-extrabold bg-teka-primary text-white hover:bg-teka-secondary transition-all w-full sm:w-auto text-center"
              >
                <FileDown className="w-4.5 h-4.5" />
                Catálogos Teka
              </Link>
              <Link
                href="/celebrate"
                className="flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl font-heading text-sm font-extrabold bg-celebrate-primary text-white hover:bg-celebrate-primary/95 transition-all w-full sm:w-auto text-center"
              >
                <FileDown className="w-4.5 h-4.5" />
                Catálogo Celebrate
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Formulário de Contato e Dúvidas Comerciais */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Esquerda: Informações de Contato */}
            <div className="space-y-6 flex flex-col justify-center">
              <span className="text-amber-600 font-heading text-xs font-extrabold uppercase tracking-widest block">Vamos Conversar?</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Seja um revendedor de sucesso ou equipe o seu hotel com quem entende.
              </h2>
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
                Quer saber o valor do faturamento mínimo de fábrica, prazos para o seu estado ou tirar alguma dúvida técnica sobre as marcas? Preencha as informações rápidas ou fale diretamente comigo no WhatsApp Comercial de forma ágil e prática.
              </p>
              
              <div className="pt-4">
                <a
                  href={getWhatsAppLink("general")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl font-heading text-sm font-extrabold bg-emerald-600 text-white hover:bg-emerald-500 shadow-md shadow-emerald-600/10 hover:shadow-emerald-600/25 transition-all duration-200"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  Chamar Direto no WhatsApp
                </a>
              </div>
            </div>

            {/* Direita: Formulário Falso Comercial direcionando ao WhatsApp */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 shadow-sm">
              <h3 className="font-heading text-lg font-bold text-slate-950 mb-6">
                Fazer Solicitação de Orçamento
              </h3>
              
              <form className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    id="name"
                    placeholder="Seu nome ou comprador"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:border-amber-500 focus:outline-none transition-colors"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                    Nome da Empresa / CNPJ
                  </label>
                  <input
                    type="text"
                    id="company"
                    placeholder="Razão social ou nome fantasia"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:border-amber-500 focus:outline-none transition-colors"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="brand-interest" className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                    Marca de Interesse
                  </label>
                  <select
                    id="brand-interest"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-white focus:border-amber-500 focus:outline-none transition-colors"
                  >
                    <option value="Teka Home">Teka (Cama, Mesa, Banho - Varejo)</option>
                    <option value="Teka Profiline">Teka Profiline (Hotelaria / Profissional)</option>
                    <option value="Celebrate">Celebrate Confeitaria (Utensílios / Moldes)</option>
                    <option value="Ambas">Todas as Marcas</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                    Detalhes do Pedido / Dúvida
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Descreva o que sua empresa necessita (ex: Orçamento de enxoval para pousada de 20 quartos, ou tabela de atacado para loja de aviamentos/confeitaria)."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:border-amber-500 focus:outline-none transition-colors"
                  ></textarea>
                </div>

                {/* Botão de Envio Comercial (Comportamento de abrir WhatsApp no Submit) */}
                <a
                  href={getWhatsAppLink("general")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-4 rounded-xl font-heading text-sm font-extrabold bg-slate-900 text-white hover:bg-slate-800 transition-colors"
                >
                  Enviar Dados e Iniciar Negócio
                </a>
              </form>
            </div>

          </div>
        </div>
      </section>

      <Footer />
      <FloatingWA />
    </>
  );
}
