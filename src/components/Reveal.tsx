import type { CSSProperties, ReactNode } from "react";
import useInView from "./useInView";

type Props = {
  /** Canto chanfrado de onde a foto se abre. */
  corner?: "tl" | "br";
  /** Mostra pronto, sem animação (ex.: hero já visto nesta visita). */
  instant?: boolean;
  /** Abre logo ao carregar, sem esperar a rolagem (fotos do topo da página). */
  immediate?: boolean;
  /** Desenha antes um traço de planta em dourado (contorno, diagonais e cotas) e só depois abre a foto. */
  blueprint?: boolean;
  /** Atraso antes de abrir, em CSS (ex.: ".45s"). */
  delay?: string;
  className?: string;
  children: ReactNode;
};

/** Revela o conteúdo com um corte diagonal que parte do canto chanfrado. */
export default function Reveal({
  corner = "tl",
  instant = false,
  immediate = false,
  blueprint = false,
  delay,
  className = "",
  children,
}: Props) {
  const [ref, inView] = useInView<HTMLDivElement>(instant, immediate);
  const style = delay ? ({ "--hb-delay": delay } as CSSProperties) : undefined;
  return (
    <div
      ref={ref}
      className={`hb-reveal hb-reveal--${corner}${blueprint ? " hb-reveal--bp" : ""}${inView ? " is-in" : ""}${
        instant ? " is-instant" : ""
      } ${className}`}
      style={style}
    >
      {children}
      {blueprint && (
        <svg className="hb-bp" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <rect pathLength={1} x="0.5" y="0.5" width="99" height="99" />
          <path pathLength={1} d="M0.5 0.5L99.5 99.5" />
          <path pathLength={1} d="M99.5 0.5L0.5 99.5" />
          <path pathLength={1} d="M4 8H96M4 6V10M96 6V10" />
          <path pathLength={1} d="M8 4V96M6 4H10M6 96H10" />
        </svg>
      )}
    </div>
  );
}
