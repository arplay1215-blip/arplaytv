/** Marca e SEO global — Arplay (streaming por internet, foco Brasil) */
export const site = {
  name: 'Arplay',
  /** Nome completo para títulos longos */
  nameLong: 'Arplay IPTV',
  title: 'Arplay — IPTV com teste grátis e planos flexíveis',
  description:
    'Arplay oferece streaming de TV por internet no Brasil: teste sem custo, planos sem fidelidade, canais ao vivo e catálogo em HD, Full HD e 4K com suporte no WhatsApp.',
  url: 'https://arplaytv.vercel.app',
  whatsapp: 'https://wa.me/5548999999999',
};

/** Palavras-chave base (use junto com termos específicos por página) */
export const keywordsBase =
  'Arplay, IPTV Brasil, TV por internet, streaming ao vivo, teste IPTV grátis, canais HD, Smart TV, TV Box';

export const navPrimary = [
  { label: 'Início', href: '/' },
  { label: 'Teste IPTV', href: '/teste-iptv' },
  { label: 'Planos', href: '/planos-iptv' },
  { label: 'Conteúdos', href: '/conteudos' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contato', href: '/contato' },
] as const;

export const navFooter = [
  { label: 'FAQ', href: '/faq' },
  { label: 'Política de privacidade', href: '/politica-de-privacidade' },
  { label: 'Termos de uso', href: '/termos-de-uso' },
] as const;

/** Guias e players — SEO e ajuda (rodapé) */
export const navGuides = [
  { label: 'IPTV 2026', href: '/iptv-2026' },
  { label: 'Teste IPTV 2026', href: '/teste-iptv-2026' },
  { label: 'IPTV XCIPTV Player', href: '/iptv-xciptv' },
  { label: 'IPTV Smarters Pro', href: '/iptv-smarters-pro' },
  { label: 'Assist Plus', href: '/assist-plus' },
  { label: 'HD Player', href: '/hd-player' },
  { label: 'Configurar IPTV (Samsung, LG, TV Box)', href: '/configurar-iptv-smart-tv' },
] as const;
