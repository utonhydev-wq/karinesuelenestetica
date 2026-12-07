export type ServiceCategory = 'todos' | 'facial' | 'cuidados';

export interface ServiceItem {
  id: string;
  index: string;
  category: Exclude<ServiceCategory, 'todos'>;
  categoryLabel: string;
  title: string;
  summary: string;
  focusPoints: string[];
  whatsappMessage: string;
}

export const CLINIC_INFO = {
  name: 'Karine Suelen Estética',
  handle: '@karinesuelenestetica',
  logoUrl: 'https://i.postimg.cc/x8pGNJ0G/logo.jpg',
  instagramUrl: 'https://www.instagram.com/karinesuelenestetica',
  whatsappNumber: '5581999638470',
  whatsappFormatted: '(81) 99963-8470',
  addressShort: 'R. do Futuro, 183 C — Cajueiro Seco',
  addressCity: 'Jaboatão dos Guararapes - PE, CEP 54330-825',
  addressFull:
    'R. do Futuro, 183 C — Cajueiro Seco, Jaboatão dos Guararapes - PE, CEP 54330-825',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=R.+do+Futuro,+183+C,+Cajueiro+Seco,+Jaboatao+dos+Guararapes,+PE,+54330-825',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Karine+Suelen+Estetica+R.+do+Futuro+183+C+Cajueiro+Seco+Jaboatao+dos+Guararapes',
  writeReviewUrl:
    'https://search.google.com/local/writereview?placeid=ChIJYZgouLfhqgcRP5ambWaO3Ec',
  ratingScore: '5.0',
  ratingCount: 7,
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encoded}`;
}

export const GENERAL_WHATSAPP_URL = buildWhatsAppUrl(
  'Olá! Gostaria de agendar um atendimento e saber mais informações sobre os procedimentos da Karine Suelen Estética.'
);

export const SERVICES: ServiceItem[] = [
  {
    id: 'limpeza-de-pele',
    index: '01',
    category: 'facial',
    categoryLabel: 'Facial',
    title: 'Limpeza de Pele Profunda',
    summary:
      'Higienização profunda com extração técnica de comedões, remoção de impurezas e equilíbrio da barreira cutânea.',
    focusPoints: [
      'Desobstrução de poros e controle de oleosidade',
      'Preparação da pele para outros protocolos faciais',
    ],
    whatsappMessage:
      'Olá! Gostaria de agendar e saber mais informações sobre a Limpeza de Pele Profunda na Karine Suelen Estética.',
  },
  {
    id: 'peelings-quimicos',
    index: '02',
    category: 'facial',
    categoryLabel: 'Facial',
    title: 'Peelings Químicos',
    summary:
      'Renovação celular controlada com ácidos selecionados conforme a necessidade individual de cada tipo de pele.',
    focusPoints: [
      'Uniformização da textura e luminosidade facial',
      'Avaliação personalizada para indicação segura',
    ],
    whatsappMessage:
      'Olá! Gostaria de agendar uma avaliação e saber mais informações sobre Peelings Químicos na Karine Suelen Estética.',
  },
  {
    id: 'acne-cicatrizes-manchas',
    index: '03',
    category: 'facial',
    categoryLabel: 'Facial',
    title: 'Acne, Cicatrizes e Manchas',
    summary:
      'Protocolos específicos voltados ao controle da acne ativa, suavização de cicatrizes de acne e clareamento de manchas.',
    focusPoints: [
      'Acompanhamento direcionado para pele acneica',
      'Estratégias combinadas para uniformização do tom',
    ],
    whatsappMessage:
      'Olá! Gostaria de agendar e saber mais informações sobre os protocolos para Acne, Cicatrizes de Acne e Manchas na Karine Suelen Estética.',
  },
  {
    id: 'design-de-sobrancelhas',
    index: '04',
    category: 'cuidados',
    categoryLabel: 'Cuidados',
    title: 'Design de Sobrancelhas',
    summary:
      'Mapeamento e alinhamento cuidadoso respeitando as proporções faciais para valorizar a expressão de forma natural.',
    focusPoints: [
      'Simetria adaptada ao formato do rosto',
      'Acabamento limpo com respeito ao desenho dos fios',
    ],
    whatsappMessage:
      'Olá! Gostaria de agendar e saber mais informações sobre o Design de Sobrancelhas na Karine Suelen Estética.',
  },
  {
    id: 'remocao-de-sinais',
    index: '05',
    category: 'cuidados',
    categoryLabel: 'Cuidados',
    title: 'Remoção de Sinais',
    summary:
      'Procedimento estético direcionado para retirada pontual de sinais na pele com avaliação prévia cuidadosa.',
    focusPoints: [
      'Análise individual antes da realização do procedimento',
      'Orientações completas de cuidados pós-sessão',
    ],
    whatsappMessage:
      'Olá! Gostaria de agendar uma avaliação e saber mais informações sobre Remoção de Sinais na Karine Suelen Estética.',
  },
  {
    id: 'massagem-estetica-drenagem',
    index: '06',
    category: 'cuidados',
    categoryLabel: 'Cuidados',
    title: 'Massagem Estética e Drenagem',
    summary:
      'Sessões manuais de massagem estética, incluindo drenagem linfática, para alívio de retenção hídrica e bem-estar.',
    focusPoints: [
      'Drenagem linfática com manobras suaves e rítmicas',
      'Auxílio na redução de inchaço e sensação de leveza',
    ],
    whatsappMessage:
      'Olá! Gostaria de agendar e saber mais informações sobre Massagem Estética e Drenagem Linfática na Karine Suelen Estética.',
  },
];

export const CLINIC_FEATURES = [
  {
    title: 'Espaço climatizado e individual',
    description:
      'Sala preparada e organizada para atendimento exclusivo por horário, oferecendo tranquilidade e privacidade durante todo o protocolo.',
  },
  {
    title: 'Estrutura com banheiro unissex',
    description:
      'Ambiente acolhedor, higienizado e equipado com banheiro unissex para maior comodidade antes e após os procedimentos.',
  },
  {
    title: 'Agendamento direto e ágil',
    description:
      'Horários marcados diretamente pelo WhatsApp (81) 99963-8470 ou pelo perfil oficial @karinesuelenestetica no Instagram.',
  },
  {
    title: 'Facilidade no pagamento',
    description:
      'Aceitamos cartões de crédito, cartões de débito e pagamento por aproximação (NFC) diretamente na clínica.',
  },
] as const;

export const RECOMMENDED_PRODUCT = {
  sectionLabel: 'Indicação de Cuidado Diário',
  name: 'Óleo de Limpeza Demaquilante Principia (OL-01)',
  description:
    'Indicado para remoção eficaz de maquiagem resistente à água, impurezas diárias e resíduos de protetor solar sem ressecar a pele.',
  composition: '30% óleo de girassol · 15% mix de tensoativos · 1% vitamina E',
  ctaLabel: 'Ver na loja',
  url: 'https://l.instagram.com/?u=https%3A%2F%2Fmeli.la%2F1pLQXYo%3Ffbclid%3DPAZXh0bgNhZW0CMTEAcGRvZgJzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAad3DcJSOpiY6yajq5u0rcD970kOL6py9E_6ga0GqoOUvAozm4KKHXLGigv4DA_aem_hEQpQbtR99n1L3PzkPIpOw&e=AUDJut-d4vAaf53Atejv7FCNg7xYiP2_khwAcazSC-x-fsjBfvVuahWL9MBbOMuFh_RD4IA1hwp1KWDCQWhVO9TjTME8EywLN_gM3geutLrwi72Fm65lUz7tufLb_FZiDGRFfy-Ql2oBnskoE_A',
} as const;

