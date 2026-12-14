/**
 * Dados editáveis do site. Substitua os valores marcados com TODO
 * (ou defina as variáveis no arquivo .env — veja .env.example).
 */
const env = import.meta.env;

export const siteConfig = {
  name: 'MTS Consultoria', // TODO: nome da consultoria
  owner: 'Matheus Maiolo', // TODO: seu nome (seção "Sobre mim")
  url: env.VITE_SITE_URL || 'https://www.seudominio.com.br',
  email: env.VITE_CONTACT_EMAIL || 'contato@seudominio.com.br', // TODO
  whatsappNumber: env.VITE_WHATSAPP_NUMBER || '5511900000000', // TODO: DDI + DDD + número
  region: 'São Paulo (SP)', // TODO: confirmar cidade e região de atendimento
  whatsappMessage:
    'Olá! Vim pelo site e gostaria de conversar sobre melhoria de processos e organização na minha empresa.',
  contactEndpoint: env.VITE_CONTACT_ENDPOINT || '',
  /** Caminho da foto profissional em /public (ex.: '/images/foto-profissional.jpg'). */
  aboutPhoto: '/public/images/foto-profissional.jpg.jpeg',
};
