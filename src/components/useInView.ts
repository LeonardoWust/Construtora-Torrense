import { useEffect, useRef, useState } from "react";
import { whenTransitionDone } from "../lib/motion";

const callbacks = new WeakMap<Element, () => void>();
let observer: IntersectionObserver | null = null;

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          // se a porta da transição ainda estiver fechada, espera ela abrir para animar
          const cb = callbacks.get(entry.target);
          if (cb) whenTransitionDone(cb);
          callbacks.delete(entry.target);
          observer?.unobserve(entry.target);
        }
      },
      { threshold: 0, rootMargin: "0px 0px -10% 0px" },
    );
  }
  return observer;
}

/**
 * Marca o elemento como visível uma única vez, quando ele entra na tela. Um só observador para a página toda.
 * skip: já começa visível, sem animar. immediate: se já estiver na tela ao montar, anima sem esperar a rolagem.
 */
export default function useInView<T extends Element>(skip = false, immediate = false) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(skip);

  useEffect(() => {
    if (skip) {
      setInView(true);
      return;
    }
    const el = ref.current;
    // Topo da página: se o elemento já aparece na tela, abre logo; senão, espera a rolagem como os demais.
    if (immediate && el && el.getBoundingClientRect().top < window.innerHeight * 0.9) {
      // dois quadros: garante que o estado inicial (coberto) foi pintado antes de abrir
      let f1 = 0;
      let f2 = 0;
      const cancelWait = whenTransitionDone(() => {
        f1 = requestAnimationFrame(() => {
          f2 = requestAnimationFrame(() => setInView(true));
        });
      });
      return () => {
        cancelWait();
        cancelAnimationFrame(f1);
        cancelAnimationFrame(f2);
      };
    }
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    callbacks.set(el, () => setInView(true));
    const io = getObserver();
    io.observe(el);
    return () => {
      io.unobserve(el);
      callbacks.delete(el);
    };
  }, [skip, immediate]);

  return [ref, inView] as const;
}
