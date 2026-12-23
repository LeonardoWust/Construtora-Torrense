/** Dados de contato usados no site. O número abaixo ainda é provisório (DDD 15): trocar pelo número real de Torres. */
export const WHATSAPP_NUMERO = "5515999999999";

export function waLink(msg: string, numero: string = WHATSAPP_NUMERO) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(msg)}`;
}
