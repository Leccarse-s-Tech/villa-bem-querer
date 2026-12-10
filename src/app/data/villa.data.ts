export interface PhotoAsset {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface EditorialItem {
  readonly title: string;
  readonly description: string;
}

export interface GuestReview {
  readonly author: string;
  readonly text: string;
}

export const VILLA_INFO = {
  name: 'Villa Bem Querer',
  subtitle: 'Hospedaria artesanal na Serra da Cantareira, Mairiporã, SP',
  hosts: 'Renato e Carol',
  address: 'R. Torajiro Torigoe, 73 - Mairiporã, SP, 07636-550',
  locationNote: 'Serra da Cantareira, a menos de uma hora de São Paulo e cerca de 36 km de Guarulhos',
  phoneDisplay: '(11) 97543-6980',
  phoneHref: 'tel:+5511975436980',
  whatsappUrl:
    'https://api.whatsapp.com/send?1=pt&phone=5511975436980&text=Ol%C3%A1%2C%20Renato%20e%20Carol!%20Gostaria%20de%20consultar%20disponibilidade%20na%20Villa%20Bem%20Querer.',
  email: 'villabemquerer@gmail.com',
  emailHref: 'mailto:villabemquerer@gmail.com',
  checkIn: '15:00',
  checkOut: '11:00',
  dailyRateText:
    'Diárias a partir de R$ 390 com café da manhã caseiro. Consulte datas e pacotes direto no WhatsApp.',
  bookingDirective:
    'Hospedagem, refeições artesanais, Day Spa e eventos exclusivos funcionam mediante reserva prévia.',
  rating: '4.9',
  reviewCount: 160,
  mapsUrl:
    'https://www.google.com/maps/place/Villa+Bem+Querer+-+Hospedaria%7CComida+e+Cerveja+Artesanal%7CTratamentos+Corporais%7CViv%C3%AAncias%7CEventos+Exclusivos%7CMairipor%C3%A3/@-23.3160213,-46.5422403,17z/data=!4m9!3m8!1s0x94ceeda9ff0b12c5:0xfbec1821cb4c9d3e!5m2!4m1!1i2!8m2!3d-23.3160213!4d-46.5422403!16s%2Fg%2F11v66c7bpy?entry=ttu',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Villa%20Bem%20Querer%2C%20R.%20Torajiro%20Torigoe%2C%2073%20-%20Mairipor%C3%A3%2C%20SP&ll=-23.3160213,-46.5422403&z=15&output=embed&hl=pt-BR',
  instagramHandle: '@villabemquerer',
  instagramUrl: 'https://instagram.com/villabemquerer',
  facebookUrl: 'https://www.facebook.com/profile.php?id=100095278526820',
  linktreeUrl: 'https://linktr.ee/villabemquerer',
} as const;

export const MARQUEE_THEMES: readonly string[] = [
  'Hospedaria na Serra',
  'Pizza Napolitana',
  'Cerveja Artesanal',
  'Day Spa e Massagens',
  'Piscina em Pedra',
  'Café da Manhã Caseiro',
  'Eventos Exclusivos',
];

export const SUITE_NAMES: readonly string[] = [
  'Lavanda',
  'Camomila',
  'Girassol externo',
  'Suíte',
];

export const TABLE_MOMENTS: readonly EditorialItem[] = [
  {
    title: 'Café da manhã caseiro',
    description:
      'Pães feitos na casa e bolo de fubá quentinho servidos no ritmo tranquilo da manhã na serra.',
  },
  {
    title: 'Noite da pizza napolitana',
    description:
      'Massa de fermentação natural assada na hora para harmonizar com vinhos e boa prosa.',
  },
  {
    title: 'Cerveja e chopp artesanal',
    description:
      'Receitas autorais brassadas na Villa pelo anfitrião Renato, servidas bem geladas à mesa.',
  },
  {
    title: 'Fogão a lenha, massas e hambúrguer',
    description:
      'Almoços fartos e noites especiais preparados sob reserva para marcar a estadia.',
  },
];

export const NATURE_EXPERIENCES: readonly EditorialItem[] = [
  {
    title: 'Day Spa e massagens',
    description:
      'Tratamentos corporais pensados para aliviar o cansaço da rotina e devolver leveza ao corpo.',
  },
  {
    title: 'Trilhas, lago e pomar',
    description:
      'Caminhadas leves sob a mata da Cantareira, pesca tranquila no lago e sombra no jardim.',
  },
  {
    title: 'Eventos exclusivos',
    description:
      'Encontros de família, comemorações intimistas e vivências personalizadas com atendimento dedicado.',
  },
];

export const FEATURED_REVIEW: GuestReview = {
  author: 'Márcio Hidehiko Kawasaki',
  text: 'A proposta de desacelerar foi cumprida com excelência. Desde o primeiro momento, tivemos a sensação de estar sendo recebidos na casa de um grande amigo, graças ao acolhimento do Renato. Muito obrigado por todo o carinho e atenção. Essa estadia proporcionou momentos inesquecíveis para nossa família. Pudemos descansar de verdade, relaxar e renovar as energias. O lugar é lindo, acolhedor e cheio de encanto. E como se não bastasse, ainda fomos presenteados com excelentes refeições e uma prosa daquelas que ficam na memória.',
};

export const GRID_REVIEWS: readonly GuestReview[] = [
  {
    author: 'Flávia Campos',
    text: 'Natureza maravilhosa, localização excelente, muito próximo de São Paulo, fácil acesso, o Renato é uma pessoa que nos acolhe com muito carinho e atenção, excelente cozinheiro, excelente cervejeiro, e realmente transmite muito afeto aos hóspedes, além de dar indicação de passeios na região. Recomendo demais a pousada Bem Querer em Mairiporã!',
  },
  {
    author: 'Felipe Romano',
    text: 'Experiência incrível, o Renato dono da pousada cuidou de cada detalhe da nossa estadia, tanto na alimentação, conforto e instalações. Voltarei com toda certeza, recomendo demais! PS: além de super gente fina ele é um mestre cervejeiro e cozinheiro de mão cheia!',
  },
  {
    author: 'Jonathas Moraes',
    text: 'Eu estava procurando um lugar sossegado, longe da rotina da cidade grande, para relaxar a mente, e encontrei exatamente isso. Nós nos sentimos como se estivéssemos na casa de um amigo, muito bem recepcionados e tratados com exclusividade. Tivemos uma noite de pizza e, pense em uma pizza! Massa deliciosa, de fermentação natural, com recheios de ótima qualidade, fora o chopp artesanal! O café da manhã era simples, mas com pães caseiros, como se estivéssemos tomando café na casa da vó.',
  },
  {
    author: 'Letícia Héllen',
    text: 'Que lugar incrível, literalmente é um refúgio. Cada cantinho desse lugar é cheio de encanto, dá pra notar em cada detalhe o quanto é cheio de amor e cuidado. Realmente me encantei com tudo, tudo muito lindo e gostoso. Desde a decoração, o ambiente em si, a recepção e acomodação de vocês. Sem comentários para as massas, pelas comidas oferecidas que vai além do sabor. Foi sensacional e mal posso esperar para retornar novamente.',
  },
  {
    author: 'Veridiana Ribeiro',
    text: 'Estive na Villa com meu namorado, amamos o lugar! Cercado de muito verde, quartos e banheiros limpos, a piscina é uma delícia! Lugar hiper familiar e com muito sossego para descansar. Amamos a comida do Renato que fez a noite do hambúrguer e estava perfeito, sem contar que ele é um cara super legal. Renato seu bolo de fubá é maravilhoso. Voltaremos em breve!',
  },
  {
    author: 'Silvia Albertini',
    text: 'Sem palavras pra descrever a hospitalidade e paz desse lugar. Renato um anfitrião maravilhoso e faz da experiência algo inesquecível.',
  },
];

export const PHOTOS = {
  heroFacade: {
    src: 'assets/images/villa-bem-querer-fachada-artesanal-mairipora.webp',
    alt: 'Parede terracota artesanal com o nome Villa Bem Querer em letras de tecido floral ao lado de janela veneziana de madeira em Mairiporã',
    width: 1600,
    height: 1280,
  },
  poolChalet: {
    src: 'assets/images/piscina-pedra-sao-tome-chale-terracota.webp',
    alt: 'Piscina ao ar livre cercada por pedra São Tomé em frente ao chalé terracota e à mata nativa da Villa Bem Querer',
    width: 1204,
    height: 1280,
  },
  heliconia: {
    src: 'assets/images/heliconia-tropical-jardim-villa-bem-querer.webp',
    alt: 'Flor tropical helicônia vermelha e amarela nos jardins da Villa Bem Querer na Serra da Cantareira',
    width: 1200,
    height: 1600,
  },
  crochetTable: {
    src: 'assets/images/gastronomia-caseira-croche-villa-bem-querer.webp',
    alt: 'Bruschetta artesanal servida em prato estampado sobre toalha de crochê feita à mão na Villa Bem Querer',
    width: 1204,
    height: 1400,
  },
  verandaGarden: {
    src: 'assets/images/varanda-jardim-caminho-pedras-mairipora.webp',
    alt: 'Varanda rústica em pedra com jardim verde, bicicleta decorada e caminho de pedras no gramado da hospedaria',
    width: 1280,
    height: 1600,
  },
  forestLake: {
    src: 'assets/images/lago-natural-mata-serra-da-cantareira.webp',
    alt: 'Lago natural cercado por árvores altas da Serra da Cantareira com chalé ao fundo na Villa Bem Querer',
    width: 1380,
    height: 1270,
  },
  whiteFlowersWall: {
    src: 'assets/images/flores-brancas-muro-ocre-jardim.webp',
    alt: 'Flores brancas crescendo junto ao muro ocre artesanal no jardim da Villa Bem Querer',
    width: 1280,
    height: 1600,
  },
  orchardForest: {
    src: 'assets/images/pomar-frutiferas-mata-atlantica-mairipora.webp',
    alt: 'Pomar ensolarado cercado por árvores nativas da Mata Atlântica em Mairiporã',
    width: 1280,
    height: 1600,
  },
  serraPanorama: {
    src: 'assets/images/villa-bem-querer-jardim-palmeiras-serra-cantareira.webp',
    alt: 'Vista externa da Villa Bem Querer com casa principal, varanda, palmeiras e muro ocre em Mairiporã',
    width: 1600,
    height: 1066,
  },
} as const satisfies Record<string, PhotoAsset>;
