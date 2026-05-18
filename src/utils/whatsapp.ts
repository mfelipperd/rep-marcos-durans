/**
 * Utilitários para geração de links e mensagens do WhatsApp
 */

// Número de telefone do seu pai (representante comercial)
// IMPORTANTE: Altere este número para o número real dele (com o DDI 55, DDD e sem espaços/traços)
export const REPRESENTATIVE_PHONE = "5511999999999"; 

export const WHATSAPP_MESSAGES = {
  general: 
    "Olá! Visitei seu site de Representações e gostaria de obter mais informações sobre as marcas que você representa. Gostaria de tirar algumas dúvidas comerciais.",
  
  tekaHome: 
    "Olá! Gostaria de falar sobre a linha de Cama, Mesa e Banho da Teka (Home/Varejo). Tenho interesse em receber a tabela de preços e condições de faturamento para lojistas.",
  
  tekaProfiline: 
    "Olá! Tenho interesse na linha profissional Teka Profiline para hotelaria/hospedagem. Gostaria de receber mais detalhes sobre o enxoval e fazer um orçamento de atacado.",
  
  celebrate: 
    "Olá! Gostaria de falar sobre a linha Celebrate Confeitaria. Tenho interesse nos utensílios profissionais, bicos e formas de silicone. Como funcionam os prazos e condições comerciais?",
  
  catalogTeka: 
    "Olá! Baixei o catálogo da Teka no seu site e gostaria de tirar dúvidas sobre pedido mínimo e prazos de entrega.",
  
  catalogCelebrate: 
    "Olá! Baixei o catálogo da Celebrate Confeitaria e gostaria de consultar as tabelas de preços e prazos de entrega para os produtos."
};

/**
 * Retorna o link completo do WhatsApp para uma determinada mensagem.
 */
export function getWhatsAppLink(messageKey: keyof typeof WHATSAPP_MESSAGES, customText?: string): string {
  const messageText = customText || WHATSAPP_MESSAGES[messageKey];
  const encodedText = encodeURIComponent(messageText);
  return `https://wa.me/${REPRESENTATIVE_PHONE}?text=${encodedText}`;
}
