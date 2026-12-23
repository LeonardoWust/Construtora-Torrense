import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { TowerScene } from "./towerScene";
import { whenTransitionDone } from "../lib/motion";
import img900 from "../assets/fotos/dom-pedro-subida-900.jpg";
import img1500 from "../assets/fotos/dom-pedro-subida-1500.jpg";
import img2200 from "../assets/fotos/dom-pedro-subida-2200.jpg";

gsap.registerPlugin(ScrollTrigger);

const ETAPAS = [
  { n: "01", titulo: "Projeto", texto: "Projeto cuidadoso e endereço bem escolhido." },
  { n: "02", titulo: "Obra", texto: "Acabamento de alto padrão em cada etapa." },
  { n: "03", titulo: "Entrega das chaves", texto: "O imóvel pronto para morar." },
];

/** Andares que a abertura constrói sozinha, antes da rolagem. */
const INTRO_FLOORS = 5;
/** Peças da cena 3D: 2 do embasamento, 16 andares e a cobertura (igual a towerScene.total). */
const TOWER_PIECES = 19;

/**
 * Cena fixa da Home, em três atos guiados pela rolagem:
 * 1. Projeto: torres em linhas douradas (3D) se constroem andar por andar sobre a planta.
 * 2. Obra: a foto real se abre por cima, a partir do canto chanfrado.
 * 3. Entrega das chaves: a câmera sobe pela foto, do térreo ao topo.
 * Sem movimento (ou sem JS), vira uma foto alta com as três etapas listadas.
 */
export default function ClimbStage({ instant = false, linkTo }: { instant?: boolean; linkTo?: string }) {
  const stageRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const frame = frameRef.current;
    const img = imgRef.current;
    const canvas = canvasRef.current;
    if (!stage || !frame || !img || !canvas || !document.documentElement.classList.contains("hb-motion")) return;

    const mm = gsap.matchMedia();
    mm.add({ desktop: "(min-width: 768px)", mobile: "(max-width: 767px)" }, (ctx) => {
      const { desktop } = ctx.conditions as { desktop: boolean };
      stage.classList.add("is-live");
      if (instant) stage.classList.add("is-instant");

      // estado compartilhado entre a rolagem, a abertura e a cena 3D
      const st = { intro: instant ? INTRO_FLOORS : 0, scroll: 0, spin: 0, glow: 1 };
      let tower: TowerScene | null = null;
      let disposed = false;
      let inView = true;
      const apply = () => {
        if (!tower) return;
        tower.setBuild(st.intro + st.scroll);
        tower.setSpin(st.spin);
        canvas.style.opacity = String(st.glow);
        if (inView && st.glow > 0.01) tower.play();
        else tower.pause();
      };

      // abertura: os primeiros andares sobem sozinhos
      let introTween: gsap.core.Tween | null = null;
      const cancelIntroWait = instant
        ? () => {}
        : whenTransitionDone(() => {
            introTween = gsap.to(st, { intro: INTRO_FLOORS, duration: 2.4, delay: 0.5, ease: "power2.out", onUpdate: apply });
          });

      // o 3D carrega depois, sem atrasar a primeira tela
      import("./towerScene")
        .then(({ createTowerScene }) => {
        if (disposed) return;
        tower = createTowerScene(canvas, { mobile: !desktop });
        if (!tower) {
          stage.classList.add("no-3d");
          return;
        }
        tower.resize();
        apply();
      })
        .catch((error) => {
          // rede instável ou arquivo antigo depois de um novo deploy: segue sem o 3D
          console.error("Não foi possível carregar a cena 3D:", error);
          if (!disposed) stage.classList.add("no-3d");
        });

      const steps = gsap.utils.toArray<HTMLElement>(".hb-climb__step", stage);
      const fill = stage.querySelector(".hb-climb__fill");
      gsap.set(steps.slice(1), { autoAlpha: 0, y: 16 });
      gsap.set(frame, { "--hb-open": "0%" });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        // a suavização (scrub) continua depois do evento de rolagem: atualiza o 3D a cada quadro
        onUpdate: apply,
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: desktop ? "+=300%" : "+=240%",
          scrub: 0.7,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onToggle: (self) => {
            inView = self.isActive || self.progress === 0;
            apply();
          },
        },
      });
      // Ato 1 (0 a 1.4): o projeto se constrói e gira
      tl.to(st, { scroll: TOWER_PIECES - INTRO_FLOORS, duration: 1.4 }, 0);
      tl.to(st, { spin: Math.PI * 0.55, duration: 2 }, 0);
      // Ato 2 (1.4 a 2.1): a foto se abre pelo chanfro e o 3D apaga
      tl.to(frame, { "--hb-open": "200%", duration: 0.7, ease: "power1.inOut" }, 1.4);
      tl.to(st, { glow: 0, duration: 0.45 }, 1.65);
      // Ato 3 (2.1 a 4): a câmera sobe pela foto
      tl.fromTo(img, { y: () => -(img.offsetHeight - stage.offsetHeight) }, { y: 0, duration: 1.9 }, 2.1);
      tl.fromTo(fill, { scaleY: 0 }, { scaleY: 1, duration: 4 }, 0);
      // troca das etapas
      tl.to(steps[0], { autoAlpha: 0, y: -16, duration: 0.2, ease: "power1.in" }, 1.45);
      tl.to(steps[1], { autoAlpha: 1, y: 0, duration: 0.2, ease: "power1.out" }, 1.7);
      tl.to(steps[1], { autoAlpha: 0, y: -16, duration: 0.2, ease: "power1.in" }, 3.0);
      tl.to(steps[2], { autoAlpha: 1, y: 0, duration: 0.2, ease: "power1.out" }, 3.25);

      const onResize = () => tower?.resize();
      window.addEventListener("resize", onResize);
      const refresh = () => ScrollTrigger.refresh();
      if (!img.complete) img.addEventListener("load", refresh, { once: true });

      return () => {
        disposed = true;
        cancelIntroWait();
        introTween?.kill();
        window.removeEventListener("resize", onResize);
        img.removeEventListener("load", refresh);
        tower?.dispose();
        tower = null;
        stage.classList.remove("is-live", "is-instant", "no-3d");
        canvas.style.opacity = "";
      };
    }, stage);
    return () => mm.revert();
  }, [instant]);

  return (
    <section ref={stageRef} className="hb-climb hb-chamfer-tl" aria-label="Do projeto à entrega das chaves">
      <div ref={frameRef} className="hb-climb__frame">
        <img
          ref={imgRef}
          className="hb-climb__img"
          src={img1500}
          srcSet={`${img900} 900w, ${img1500} 1500w, ${img2200} 2200w`}
          sizes="100vw"
          width={1500}
          height={2666}
          alt="As duas torres dos Edifícios Dom Pedro I e II, vistas de baixo para cima a partir de um gramado, sob céu com nuvens"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <canvas ref={canvasRef} className="hb-climb__canvas" aria-hidden="true" />
      <div className="hb-climb__panel">
        <div className="hb-climb__bar" aria-hidden="true">
          <span className="hb-climb__fill" />
        </div>
        <div className="hb-climb__body">
          <p className="hb-climb__label">Do projeto à entrega</p>
          <ol className="hb-climb__steps">
            {ETAPAS.map((e) => (
              <li key={e.n} className="hb-climb__step">
                <span className="hb-climb__num" aria-hidden="true">
                  {e.n}
                </span>
                <span className="hb-climb__title">{e.titulo}</span>
                <span className="hb-climb__text">{e.texto}</span>
              </li>
            ))}
          </ol>
          {linkTo ? (
            <Link to={linkTo} className="hb-climb__cap">
              Na foto · Edifícios Dom Pedro I e II · Passo de Torres, SC
            </Link>
          ) : (
            <p className="hb-climb__cap hb-climb__cap--text">Na foto · Edifícios Dom Pedro I e II · Passo de Torres, SC</p>
          )}
        </div>
      </div>
    </section>
  );
}
