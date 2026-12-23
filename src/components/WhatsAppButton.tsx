import WhatsAppIcon from "./WhatsAppIcon";
import { waLink } from "../data/contato";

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
