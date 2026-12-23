import { useState, useRef, useEffect } from "react";
import Reveal from "./Reveal";

/* ─────────────────────────────────────────────
   TYPES
───────────────────────────────────────────── */
interface GalleryImage {
  src: string;
  alt: string;
  badge?: string;
}

interface Props {
  images: GalleryImage[];
}

/* ─────────────────────────────────────────────
   CSS  (scoped via .empg- prefix)
───────────────────────────────────────────── */
const css = `
  .empg { display: flex; flex-direction: column; gap: var(--gutter); min-width: 0; max-width: 100%; }

  .empg__main {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    background: var(--clr-black);
    clip-path: polygon(var(--chamfer) 0, 100% 0, 100% 100%, 0 100%, 0 var(--chamfer));
  }
  .empg__main-img { width: 100%; height: 100%; max-width: 100%; object-fit: cover; display: block; transition: opacity .25s ease; }
  .empg__main-img.is-loading { opacity: 0; }

  .empg__badge,
  .empg__counter {
    position: absolute;
    bottom: 0;
    z-index: 2;
    padding: .5rem .875rem;
    background: var(--clr-black);
    border-top: 2px solid var(--color-gold);
    font-family: var(--font-sans);
    font-size: var(--fs-eyebrow);
    font-weight: 600;
    letter-spacing: .16em;
    text-transform: uppercase;
    pointer-events: none;
  }
  .empg__badge { left: 0; color: var(--color-gold); }
  .empg__counter { right: 0; color: var(--color-on-dark); }

  .empg__arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 3;
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    background: var(--clr-black);
    border: 1px solid var(--color-line-dark);
    color: var(--color-gold);
    font-size: 1.5rem;
    line-height: 1;
    cursor: pointer;
    user-select: none;
    transition: border-color .2s ease, color .2s ease;
  }
  .empg__arrow:hover:not(:disabled) { border-color: var(--color-gold); color: var(--color-on-dark); }
  .empg__arrow:disabled { opacity: .35; cursor: default; }
  .empg__arrow--prev { left: 0; }
  .empg__arrow--next { right: 0; }

  .empg__thumbs { display: flex; gap: .5rem; overflow-x: auto; padding-bottom: 4px; scrollbar-width: thin; scrollbar-color: var(--color-gold) transparent; }

  .empg__thumb {
    flex: 0 0 112px;
    aspect-ratio: 3 / 2;
    overflow: hidden;
    cursor: pointer;
    padding: 0;
    border: 2px solid transparent;
    background: var(--clr-black);
    transition: border-color .2s ease, opacity .2s ease;
  }
  .empg__thumb.is-active { border-color: var(--color-gold); }
  .empg__thumb:not(.is-active) { opacity: .6; }
  .empg__thumb:not(.is-active):hover { opacity: 1; }
  .empg__thumb-img { width: 100%; height: 100%; object-fit: cover; display: block; pointer-events: none; }

  @media (prefers-reduced-motion: reduce) {
    .empg__thumbs { scroll-behavior: auto; }
  }
`;

/* ─────────────────────────────────────────────
   COMPONENT
───────────────────────────────────────────── */
export default function EmpGallery({ images }: Props) {
  const [active, setActive] = useState(0);
  const [loading, setLoading] = useState(false);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Reset para a primeira foto sempre que trocar de empreendimento
  useEffect(() => {
    setActive(0);
    setLoading(false);
    if (thumbsRef.current) {
      thumbsRef.current.scrollLeft = 0;
    }
  }, [images]);

  if (!images.length) return null;

  // Garante que o índice nunca ultrapassa o total de imagens disponíveis
  const safeActive = Math.min(active, images.length - 1);
  const current = images[safeActive];
  const total   = images.length;

  /* ── Navigate to index, auto-scroll strip ── */
  function goTo(idx: number) {
    if (idx === active || idx < 0 || idx >= total) return;
    setLoading(true);
    setActive(idx);

    // scroll the selected thumb into view inside the strip
    const thumb = thumbRefs.current[idx];
    if (thumb) {
      thumb.scrollIntoView({ inline: "nearest", block: "nearest" });
    }
  }

  return (
    <>
      <style>{css}</style>

      <div className="empg">
        {/* ── Main image ── */}
        <Reveal corner="tl" immediate delay=".35s">
        <div className="empg__main">
          <img
            key={safeActive}
            className={"empg__main-img" + (loading ? " is-loading" : "")}
            src={current.src}
            alt={current.alt}
            onLoad={() => setLoading(false)}
          />

          {current.badge && (
            <span className="empg__badge">{current.badge}</span>
          )}

          <span className="empg__counter">{safeActive + 1} / {total}</span>

          {/* Prev arrow */}
          <button
            type="button"
            className="empg__arrow empg__arrow--prev"
            aria-label="Imagem anterior"
            disabled={safeActive === 0}
            onClick={() => goTo(safeActive - 1)}
          >
            <span aria-hidden="true">‹</span>
          </button>

          {/* Next arrow */}
          <button
            type="button"
            className="empg__arrow empg__arrow--next"
            aria-label="Próxima imagem"
            disabled={safeActive === total - 1}
            onClick={() => goTo(safeActive + 1)}
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
        </Reveal>

        {/* ── Thumbnails ── */}
        {total > 1 && (
          <div className="empg__thumbs" ref={thumbsRef}>
            {images.map((img, idx) => (
              <button
                key={idx}
                ref={el => { thumbRefs.current[idx] = el; }}
                type="button"
                className={"empg__thumb" + (idx === safeActive ? " is-active" : "")}
                aria-label={`Ver imagem ${idx + 1}: ${img.alt}`}
                aria-pressed={idx === safeActive}
                onClick={() => goTo(idx)}
              >
                <img className="empg__thumb-img" src={img.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
