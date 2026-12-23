/**
 * Coordenação entre a transição de página (a porta com a chave) e as animações de entrada.
 * Enquanto a porta está fechada, o <html> tem a classe abaixo; as animações da página nova
 * esperam ela sair para começar, senão rodariam escondidas atrás da porta.
 */
export const TRANSITION_BUSY_CLASS = "hb-pt-busy";

export function setTransitionBusy(on: boolean) {
  document.documentElement.classList.toggle(TRANSITION_BUSY_CLASS, on);
}

/** Chama cb quando não houver transição em andamento. Devolve uma função que cancela a espera. */
export function whenTransitionDone(cb: () => void): () => void {
  const root = document.documentElement;
  if (!root.classList.contains(TRANSITION_BUSY_CLASS)) {
    cb();
    return () => {};
  }
  const mo = new MutationObserver(() => {
    if (!root.classList.contains(TRANSITION_BUSY_CLASS)) {
      mo.disconnect();
      cb();
    }
  });
  mo.observe(root, { attributes: true, attributeFilter: ["class"] });
  return () => mo.disconnect();
}
