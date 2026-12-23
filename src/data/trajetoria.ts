/**
 * Lista "Nossas obras" (Trajetória) da Home. Editável no painel em /admin/trajetoria.
 * Campos vazios ("") de ano, tipo e local aparecem no site como "DADO A CONFIRMAR".
 */
export interface ObraTrajetoria {
  /** identificador interno do item na lista */
  chave: string;
  /** id do empreendimento ligado; "" quando a obra não tem página no site */
  empreendimentoId: string;
  nome: string;
  ano: string;
  tipo: string;
  local: string;
  /** frase curta acima do nome (ex.: "Obra mais recente"); vazia = não aparece */
  nota: string;
  /** null = "FOTO PENDENTE" */
  foto: { src: string; alt: string } | null;
}

export const TRAJETORIA_PADRAO: ObraTrajetoria[] = [
  {
    chave: "residencial-imperador",
    empreendimentoId: "residencial-imperador",
    nome: "Edifício Residencial Imperador",
    ano: "2013",
    tipo: "Edifício residencial",
    local: "",
    nota: "Primeiro grande empreendimento",
    foto: {
      src: "/fotos/obras/imperador-entrada.jpg",
      alt: "Porta de entrada do Edifício Residencial Imperador, com o nome do prédio no capacho",
    },
  },
  {
    chave: "dom-pedro-i-e-ii",
    empreendimentoId: "dom-pedro-i-e-ii",
    nome: "Edifícios Dom Pedro I e II",
    ano: "2020",
    tipo: "Edifícios residenciais",
    local: "Passo de Torres, SC",
    nota: "",
    foto: {
      src: "/fotos/obras/dom-pedro-torres.jpg",
      alt: "As duas torres dos Edifícios Dom Pedro I e II vistas de um gramado em frente",
    },
  },
  { chave: "bistek", empreendimentoId: "", nome: "Supermercado Bistek", ano: "2020", tipo: "Supermercado", local: "Torres, RS", nota: "", foto: null },
  { chave: "virginia-business", empreendimentoId: "", nome: "Virgínia Business", ano: "", tipo: "", local: "", nota: "Obras iniciadas em 2023", foto: null },
  { chave: "academia-kirra", empreendimentoId: "", nome: "Academia Kirra", ano: "", tipo: "Academia", local: "", nota: "Obra mais recente", foto: null },
];

export const isObraTrajetoria = (v: unknown): v is ObraTrajetoria => {
  if (typeof v !== "object" || v === null) return false;
  const o = v as Record<string, unknown>;
  const textos = ["chave", "empreendimentoId", "nome", "ano", "tipo", "local", "nota"];
  if (!textos.every((k) => typeof o[k] === "string")) return false;
  if (o.foto === null) return true;
  const f = o.foto as Record<string, unknown> | undefined;
  return typeof f === "object" && f !== null && typeof f.src === "string" && typeof f.alt === "string";
};
