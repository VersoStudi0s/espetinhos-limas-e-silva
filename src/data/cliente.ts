// Todos os dados e textos do cliente ficam aqui.
export const cliente = {
  nome: 'Espetinhos Limas e Silva',
  slogan: 'Fazemos com carinho!',
  cidade: 'Marília/SP',
  instagram: 'https://www.instagram.com/espetinhos_limasesilva_marilia',
  whatsapps: [
    { numero: '(14) 99167-2378', link: 'https://wa.me/5514991672378' },
    { numero: '(67) 99345-0664', link: 'https://wa.me/5567993450664' },
  ],
  // Sem "foto", o card vira um card tipográfico com brasas em CSS.
  cardapio: [
    // CONFIRMAR COM CLIENTE: os cubos da imagem são mesmo de carne
    { sabor: 'Carne', foto: '/media/carne.webp', alt: 'Espetinhos na grelha' },
    // CONFIRMAR: pedir foto de linguiça ao cliente
    { sabor: 'Linguiça', foto: '', alt: '' },
    { sabor: 'Frango', foto: '/media/frango.webp', alt: 'Bandeja de espetinhos de frango temperados, antes de ir para a grelha' },
    // CONFIRMAR COM CLIENTE: a foto da bandeja é mesmo de kafta
    { sabor: 'Kafta', foto: '/media/kafta.webp', alt: 'Bandeja de espetinhos de kafta, antes de ir para a grelha' },
  ],
  bebidas: 'cerveja e guaraná',
  pagamentos: 'cartão, Pix e dinheiro',
  funcionamento: 'Funcionamos todos os dias',
  // CONFIRMAR COM CLIENTE: texto provisório
  quemSomos: {
    texto: 'Por trás da Espetinhos Limas e Silva está um casal que prepara cada espetinho com cuidado. A proposta é simples e vai no nosso slogan: fazemos com carinho.',
    video: [{ src: '/media/grelha.mp4', type: 'video/mp4' }],
    poster: '/media/grelha-poster.webp',
    alt: 'Espetinhos assando na churrasqueira',
  },
  // CONFIRMAR COM CLIENTE: como funciona o atendimento e que tipos de evento atendem
  eventos: {
    texto: 'Vai ter festa, confraternização ou evento? Atendemos com os nossos espetinhos. Chame no WhatsApp, conte como vai ser e peça seu orçamento.',
    atendemos: ['Festas', 'Confraternizações', 'Eventos'],
  },
  // CONFIRMAR COM CLIENTE: há retirada? há entrega ou atendimento no local?
  passos: [
    { titulo: 'Chame no WhatsApp', texto: 'Escolha um dos nossos dois números.' },
    { titulo: 'Combine o pedido', texto: 'Diga os sabores e a quantidade.' },
    { titulo: 'Retire ou combine', texto: 'Retire o pedido ou combine o atendimento.' },
  ],
  hero: {
    poster: '/media/hero-poster.webp',
    posterAlt: 'Espetinhos assando na grelha',
    video: [
      { src: '/media/hero.webm', type: 'video/webm' },
      { src: '/media/hero.mp4', type: 'video/mp4' },
    ],
  },
}
