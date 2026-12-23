export interface Empreendimento {
  id: string;
  nome: string;
  status: "na-planta" | "em-construcao" | "pronto";
  cidade: string;
  metragem: string;
  dormitorios: string;
  vagas: string;
  andares: string;
  unidades: string;
  descricao: string;
  diferenciais: string[];
  galeria: { src: string; alt: string }[];
  whatsapp: string;
  whatsappMsg: string;
  destaque: boolean;
}

/**
 * Empreendimentos reais da Torrense. Campos vazios ("") aparecem no site como "DADO A CONFIRMAR".
 * Fotos em public/fotos/empreendimentos/<id>/ (endereços fixos, que não mudam entre builds).
 * Fontes: linha do tempo de Quem Somos (anos e cidade) e as fotos (diferenciais visíveis).
 */
const FOTOS = "/fotos/empreendimentos";

export const EMPREENDIMENTOS: Empreendimento[] = [
  {
    id: "dom-pedro-i-e-ii",
    nome: "Edifícios Dom Pedro I e II",
    status: "pronto",
    cidade: "Passo de Torres, SC",
    metragem: "",
    dormitorios: "",
    vagas: "",
    andares: "",
    unidades: "",
    descricao:
      "Os Edifícios Dom Pedro I e II, em Passo de Torres (SC), foram finalizados pela Torrense em 2020. São duas torres residenciais com lojas no térreo e área de lazer com piscinas adulto e infantil, deck com pergolado, academia e espaço infantil.",
    diferenciais: [
      "Piscina adulto e infantil",
      "Deck com pergolado",
      "Academia",
      "Espaço infantil",
      "Hall de entrada mobiliado",
      "Lojas no térreo",
    ],
    galeria: [
      { src: `${FOTOS}/dom-pedro-i-e-ii/01-fachada.jpg`, alt: "Fachada das duas torres, com lojas no térreo" },
      { src: `${FOTOS}/dom-pedro-i-e-ii/02-torres.jpg`, alt: "As duas torres vistas do gramado em frente" },
      { src: `${FOTOS}/dom-pedro-i-e-ii/03-hall.jpg`, alt: "Hall de entrada com espelhos, poltronas e plantas" },
      { src: `${FOTOS}/dom-pedro-i-e-ii/04-piscinas.jpg`, alt: "Deck com piscina adulto e infantil entre as torres" },
      { src: `${FOTOS}/dom-pedro-i-e-ii/05-deck-pergolado.jpg`, alt: "Deck com pergolado de madeira entre as torres" },
      { src: `${FOTOS}/dom-pedro-i-e-ii/06-deck-vista.jpg`, alt: "Pergolado no deck, com vista aberta ao fundo" },
      { src: `${FOTOS}/dom-pedro-i-e-ii/07-academia.jpg`, alt: "Academia com bicicletas ergométricas e estação de musculação" },
      { src: `${FOTOS}/dom-pedro-i-e-ii/08-espaco-infantil.jpg`, alt: "Espaço infantil com estantes em forma de casinha e brinquedos" },
    ],
    whatsapp: "5515999999999",
    whatsappMsg: "Olá! Gostaria de saber mais sobre os Edifícios Dom Pedro I e II.",
    destaque: true,
  },
  {
    id: "residencial-imperador",
    nome: "Edifício Residencial Imperador",
    status: "pronto",
    cidade: "",
    metragem: "",
    dormitorios: "",
    vagas: "",
    andares: "",
    unidades: "",
    descricao:
      "O Edifício Residencial Imperador foi o primeiro grande empreendimento da Torrense, entregue em 2013. A torre tem lojas no térreo, hall de entrada revestido, espaço infantil e terraço.",
    diferenciais: ["Hall de entrada revestido", "Espaço infantil", "Terraço", "Ambiente com churrasqueira", "Lojas no térreo"],
    galeria: [
      { src: `${FOTOS}/residencial-imperador/01-fachada.jpg`, alt: "Fachada da torre vista de baixo, com lojas no térreo" },
      { src: `${FOTOS}/residencial-imperador/02-fachada-vertical.jpg`, alt: "A torre inteira vista da rua" },
      { src: `${FOTOS}/residencial-imperador/03-entrada.jpg`, alt: "Porta de entrada com o nome do prédio no capacho" },
      { src: `${FOTOS}/residencial-imperador/04-hall.jpg`, alt: "Hall de entrada com paredes revestidas e aparador" },
      { src: `${FOTOS}/residencial-imperador/05-hall-elevador.jpg`, alt: "Hall com acesso ao elevador e poltronas" },
      { src: `${FOTOS}/residencial-imperador/06-espaco-infantil.jpg`, alt: "Espaço infantil com bancos e brinquedos" },
      { src: `${FOTOS}/residencial-imperador/07-terraco.jpg`, alt: "Terraço com escada de madeira e vista para a cidade" },
      { src: `${FOTOS}/residencial-imperador/08-ambiente-churrasqueira.jpg`, alt: "Ambiente com churrasqueira e cozinha" },
    ],
    whatsapp: "5515999999999",
    whatsappMsg: "Olá! Gostaria de saber mais sobre o Edifício Residencial Imperador.",
    destaque: true,
  },
];

export const STATUS_LABEL: Record<string, string> = {
  "na-planta": "Na Planta",
  "em-construcao": "Em Construção",
  "pronto": "Pronto",
};

export const STATUS_CLASS: Record<string, string> = {
  "na-planta": "status--na-planta",
  "em-construcao": "status--em-construcao",
  "pronto": "status--pronto",
};
