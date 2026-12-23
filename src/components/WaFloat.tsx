import WhatsAppIcon from "./WhatsAppIcon";

export default function WaFloat() {
  return (
    <a
      href="https://wa.me/5515999999999?text=Ol%C3%A1%2C+gostaria+de+saber+mais+sobre+os+empreendimentos+Torrense."
      className="wa-float"
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppIcon />
      <span className="sr-only">Falar no WhatsApp (abre em nova aba)</span>
    </a>
  );
}
