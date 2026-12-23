import WhatsAppIcon from "./WhatsAppIcon";

export const WHATSAPP_NUMERO = "5515999999999";

export function waLink(msg: string, numero: string = WHATSAPP_NUMERO) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(msg)}`;
}

type Props = {
  href?: string;
  label?: string;
  className?: string;
};

export default function WhatsAppButton({
  href = waLink("Olá! Gostaria de saber mais sobre os empreendimentos Torrense."),
  label = "Falar no WhatsApp",
  className = "",
}: Props) {
  return (
    <a href={href} className={"hb-btn hb-btn--gold " + className} target="_blank" rel="noopener noreferrer">
      <WhatsAppIcon />
      {label}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  );
}
