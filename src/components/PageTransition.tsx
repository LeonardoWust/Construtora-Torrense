import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { KEY_PATH, KEY_VIEWBOX } from "./logoKey";
import { setTransitionBusy } from "../lib/motion";

/**
 * Transição entre páginas: a chave abre a porta da página nova.
 * 1. Duas folhas de porta escuras se fecham e se encontram numa fresta dourada no centro.
 * 2. Na fresta aparece um espelho de fechadura em losango; a chave da logo se desenha e entra nele.
 * 3. A página troca por baixo; a chave gira sobre o eixo e o miolo da fechadura gira junto.
 * 4. As folhas se abrem para os lados (a chave vai junto com a folha esquerda) e revelam a página.
 * Só roda com .hb-motion (sem pedido de redução de movimento).
 */

/** Fração da largura da chave que fica fora da fresta antes de entrar, e quanto ela entra. */
const GAP = 0.06;
const DEPTH = 0.5;


export default function PageTransition() {
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const busy = useRef(false);
  const waiting = useRef(false);
  const fallback = useRef(0);

  const parts = () => {
    const el = ref.current!;
    return {
      el,
      left: el.querySelector(".hb-pt__door--l"),
      right: el.querySelector(".hb-pt__door--r"),
      keyWrap: el.querySelector<HTMLElement>(".hb-pt__keywrap")!,
      key: el.querySelector(".hb-pt__key"),
      outline: el.querySelector(".hb-pt__outline"),
      fill: el.querySelector(".hb-pt__fill"),
      lock: el.querySelector(".hb-pt__lock"),
      core: el.querySelector(".hb-pt__core"),
    };
  };

  const uncover = () => {
    window.clearTimeout(fallback.current);
    if (!ref.current) return;
    const { el, left, right, key, lock, core } = parts();
    gsap
      .timeline({
        onComplete: () => {
          gsap.set(el, { autoAlpha: 0 });
          setTransitionBusy(false);
          busy.current = false;
          document.getElementById("conteudo")?.focus({ preventScroll: true });
        },
      })
      // a chave gira na fechadura
      .to(key, { rotationX: 90, duration: 0.3, ease: "power2.in" }, 0)
      .to(core, { rotation: 90, svgOrigin: "50 50", duration: 0.3, ease: "power2.inOut" }, 0)
      // a porta abre: a página nova pode começar as animações de entrada
      .call(() => setTransitionBusy(false), [], 0.24)
      .to(lock, { autoAlpha: 0, duration: 0.15 }, 0.26)
      .to(left, { xPercent: -100, duration: 0.46, ease: "power3.inOut" }, 0.24)
      .to(right, { xPercent: 100, duration: 0.46, ease: "power3.inOut" }, 0.24);
  };

  useEffect(() => {
    const root = document.documentElement;

    const onClick = (e: MouseEvent) => {
      if (!root.classList.contains("hb-motion")) return;
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href || !href.startsWith("/") || href.startsWith("//")) return;
      const url = new URL(href, window.location.href);
      if (url.pathname === window.location.pathname || url.pathname.startsWith("/admin")) return;

      // Durante uma transição em andamento, deixa o clique seguir normalmente (sem animação).
      if (busy.current || !ref.current) return;

      // Impede o Link de navegar na hora; a navegação acontece com a porta fechada.
      e.preventDefault();
      busy.current = true;
      setTransitionBusy(true);
      const to = url.pathname + url.search + url.hash;
      const from = window.location.pathname;

      const { el, left, right, keyWrap, key, outline, fill, lock, core } = parts();
      const kw = keyWrap.offsetWidth;
      gsap
        .timeline({
          onComplete: () => {
            // Se o visitante voltou (botão Voltar) enquanto a porta fechava, não força a ida ao link.
            if (window.location.pathname !== from) {
              uncover();
              return;
            }
            waiting.current = true;
            navigate(to);
            // segurança: se a rota não mudar, abre a porta mesmo assim
            fallback.current = window.setTimeout(() => {
              if (waiting.current) {
                waiting.current = false;
                uncover();
              }
            }, 1200);
          },
        })
        .set(el, { autoAlpha: 1 })
        .set(left, { xPercent: -100 })
        .set(right, { xPercent: 100 })
        .set(keyWrap, { x: -GAP * kw, y: 0, yPercent: -46.7 })
        .set(key, { rotationX: 0, transformPerspective: 900, autoAlpha: 1 })
        .set(outline, { strokeDashoffset: 1 })
        .set(fill, { autoAlpha: 0 })
        .set(lock, { autoAlpha: 0, scale: 0.7 })
        .set(core, { rotation: 0, svgOrigin: "50 50" })
        // a porta fecha
        .to(left, { xPercent: 0, duration: 0.34, ease: "power3.inOut" }, 0)
        .to(right, { xPercent: 0, duration: 0.34, ease: "power3.inOut" }, 0)
        .to(lock, { autoAlpha: 1, scale: 1, duration: 0.24, ease: "back.out(2)" }, 0.26)
        // a chave se desenha
        .to(outline, { strokeDashoffset: 0, duration: 0.3, ease: "power2.inOut" }, 0.14)
        .to(fill, { autoAlpha: 1, duration: 0.14, ease: "power1.out" }, 0.36)
        // e entra na fechadura
        .to(keyWrap, { x: DEPTH * kw, duration: 0.3, ease: "power2.inOut" }, 0.44);
    };

    // Fase de captura: roda antes do Link do React Router.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  useEffect(() => {
    if (!waiting.current) return;
    waiting.current = false;
    // espera a página nova pintar antes de girar a chave e abrir a porta
    let f2 = 0;
    const f1 = requestAnimationFrame(() => {
      f2 = requestAnimationFrame(uncover);
    });
    return () => {
      cancelAnimationFrame(f1);
      cancelAnimationFrame(f2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <div ref={ref} className="hb-pt" aria-hidden="true">
      <div className="hb-pt__door hb-pt__door--l">
        <div className="hb-pt__keywrap">
          <svg className="hb-pt__key" viewBox={KEY_VIEWBOX} focusable="false">
            <path className="hb-pt__fill" d={KEY_PATH} />
            <path className="hb-pt__outline" d={KEY_PATH} pathLength={1} />
          </svg>
        </div>
      </div>
      <div className="hb-pt__door hb-pt__door--r" />
      <svg className="hb-pt__lock" viewBox="0 0 100 100" focusable="false">
        <polygon className="hb-pt__plate" points="50,3 97,50 50,97 3,50" />
        <polygon className="hb-pt__plate hb-pt__plate--in" points="50,16 84,50 50,84 16,50" />
        <g className="hb-pt__core">
          <rect x="46.5" y="33" width="7" height="34" />
        </g>
      </svg>
    </div>
  );
}
