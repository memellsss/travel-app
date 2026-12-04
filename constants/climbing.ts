export const siteName = 'Travel App'

export const navigation = [
  { href: '#inicio', label: 'Início' },
  { href: '#mapa', label: 'Mapa' },
  { href: '#destinos', label: 'Destinos' },
  { href: '#guia', label: 'Guia' },
]

export const disciplines = ['Esportiva', 'Tradicional', 'Boulder'] as const

type Discipline = typeof disciplines[number]

export type ClimbingSpot = {
  id: string
  name: string
  location: string
  discipline: Discipline
  description: string
  activities: string
  trail: string
  level: { label: string; guidance: string }
  mapQuery: string
  image?: { src: string; alt: string }
}

export const climbingSpots: ClimbingSpot[] = [
  {
    id: 'pedra-do-bau',
    name: 'Pedra do Baú',
    location: 'São Bento do Sapucaí, SP',
    discipline: 'Tradicional',
    description: 'Paredões de granito e vias de várias enfiadas em um dos cartões-postais da Serra da Mantiqueira.',
    activities: 'Caminhe até o mirante do Bauzinho ou programe uma escalada de várias etapas no paredão do Baú.',
    trail: 'A caminhada até o Bauzinho é curta. A subida ao cume do Baú pela via ferrata é técnica: tem trechos íngremes e expostos com grampos de ferro e exige equipamento de segurança específico.',
    level: {
      label: 'Intermediário a avançado',
      guidance: 'Para escalar o Baú, tenha experiência em vias longas. Para conhecer a região sem escalar, o Bauzinho é a opção de caminhada.',
    },
    mapQuery: 'Pedra do Baú, São Bento do Sapucaí, SP',
    image: { src: '/climbing-bau.webp', alt: 'Paredões da Pedra do Baú acima da mata da Mantiqueira' },
  },
  {
    id: 'serra-do-cipo',
    name: 'Serra do Cipó',
    location: 'Santana do Riacho, MG',
    discipline: 'Esportiva',
    description: 'Um dos polos brasileiros da escalada esportiva em calcário, com vários setores e estilos de via.',
    activities: 'Escolha um setor do Morro da Pedreira e experimente vias esportivas em calcário, de paredes verticais a trechos inclinados para fora.',
    trail: 'A aproximação é a pé por trilhas que levam à base dos paredões. O ponto de saída e o esforço da caminhada mudam conforme o setor (G1, G2 ou G3).',
    level: {
      label: 'Do iniciante ao avançado',
      guidance: 'Você encontra vias de diferentes graus. Se for sua primeira vez na rocha, vá com instrução e escolha uma via de iniciação no croqui.',
    },
    mapQuery: 'Grupo 3 Escalada, Serra do Cipó, Santana do Riacho, MG',
    image: { src: '/climbing-cipo.webp', alt: 'Paisagem rochosa da Serra do Cipó, em Minas Gerais' },
  },
  {
    id: 'igatu',
    name: 'Igatu',
    location: 'Andaraí, BA',
    discipline: 'Boulder',
    description: 'Blocos rochosos espalhados pelos campos e arredores da vila histórica na Chapada Diamantina.',
    activities: 'Explore as linhas de boulder do setor Labirinto e reserve um tempo para conhecer as ruas de pedra da vila.',
    trail: 'O Labirinto fica a uma caminhada curta da vila. Para outros setores, consulte o croqui: a distância e o terreno variam, o que faz diferença ao carregar o colchão de boulder.',
    level: {
      label: 'Do iniciante ao avançado',
      guidance: 'Para começar, escolha blocos baixos com área de queda regular. Nos desafios mais técnicos, confira a altura e a aterrissagem além do grau.',
    },
    mapQuery: 'Igatu, Andaraí, BA',
    image: { src: '/climbing-igatu.webp', alt: 'Formações rochosas na região de Igatu, na Chapada Diamantina' },
  },
  {
    id: 'morro-da-urca',
    name: 'Morro da Urca',
    location: 'Rio de Janeiro, RJ',
    discipline: 'Tradicional',
    description: 'Vias em rocha com vista para a Baía de Guanabara, no mesmo complexo do Pão de Açúcar.',
    activities: 'Faça a trilha até o mirante ou combine uma visita à Urca com escalada em rocha e vista para a Baía de Guanabara.',
    trail: 'A trilha de visitação é de esforço moderado: sai da Pista Cláudio Coutinho, perto da Praia Vermelha, e sobe pela mata com degraus. O acesso à base da via depende do croqui.',
    level: {
      label: 'Intermediário a avançado',
      guidance: 'Para as vias tradicionais, escolha de acordo com sua experiência em rocha e em vias longas. Dá para fazer a trilha de visitação sem escalar.',
    },
    mapQuery: 'Morro da Urca, Rio de Janeiro, RJ',
  },
  {
    id: 'anhangava',
    name: 'Morro do Anhangava',
    location: 'Quatro Barras, PR',
    discipline: 'Esportiva',
    description: 'Clássico da escalada paranaense, com setores de rocha ao longo do morro, na Serra da Baitaca.',
    activities: 'Pratique escalada nos paredões do Anhangava ou faça a caminhada até o cume para ver a Serra da Baitaca.',
    trail: 'O acesso costuma começar na Borda do Campo. A subida ao cume exige fôlego, com trechos íngremes e rochosos. Para escalar, a aproximação muda conforme o paredão.',
    level: {
      label: 'Do iniciante ao avançado',
      guidance: 'O morro tem tradição como escola de escalada. Para começar, vá com orientação e escolha uma via compatível com sua experiência.',
    },
    mapQuery: 'Morro do Anhangava, Quatro Barras, PR',
  },
  {
    id: 'cocalzinho',
    name: 'Cocalzinho de Goiás',
    location: 'Cocalzinho de Goiás, GO',
    discipline: 'Boulder',
    description: 'Blocos de quartzito entre os campos do Cerrado, na região da Serra dos Pireneus.',
    activities: 'Passe o dia explorando linhas de boulder em quartzito, em setores como Saci e Cine, entre as formações do Cerrado.',
    trail: 'O acesso entre os blocos é a pé e varia de setor para setor. Combine o ponto de partida antes de sair e conte com trechos abertos ao sol ao levar o colchão de boulder.',
    level: {
      label: 'Do iniciante ao avançado',
      guidance: 'Há desafios de vários graus. Para iniciar, prefira blocos baixos e com boa área de queda; deixe os blocos altos para quem já tem experiência.',
    },
    mapQuery: 'Cidade de Pedra, Cocalzinho de Goiás, GO',
  },
]
