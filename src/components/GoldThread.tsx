import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/**
 * Fio dourado contínuo na coluna-régua (a partir de 1024px).
 * Cresce com a rolagem e acende o numeral de cada seção quando chega nele.
 */
export default function GoldThread() {
  const { pathname } = useLocation();
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const track = trackRef.current;
    const fill = fillRef.current;
    const host = document.getElementById("conteudo");
    if (!track || !fill || !host || !root.classList.contains("hb-motion")) return;

    const mq = window.matchMedia("(min-width: 1024px)");
    let rules: HTMLElement[] = [];
    let centers: number[] = [];
    let top = 0;
    let height = 0;
    let frame = 0;

    const off = () => {
      track.hidden = true;
      root.classList.remove("hb-thread");
      rules.forEach((r) => r.classList.remove("is-lit"));
    };

    const update = () => {
      frame = 0;
      if (track.hidden || height <= 0) return;
      const hostTop = host.getBoundingClientRect().top + window.scrollY;
      const reach = window.scrollY + window.innerHeight * 0.55 - hostTop;
      const p = Math.min(1, Math.max(0, (reach - top) / height));
      fill.style.transform = `scaleY(${p})`;
      const head = top + p * height;
      rules.forEach((r, i) => r.classList.toggle("is-lit", centers[i] <= head + 2));
    };

    const measure = () => {
      rules = Array.from(host.querySelectorAll<HTMLElement>(".hb-rule"));
      if (!mq.matches || rules.length < 2) return off();
      const hostBox = host.getBoundingClientRect();
      const nums = rules.map((r) => (r.querySelector(".hb-rule__num") as HTMLElement).getBoundingClientRect());
      centers = nums.map((n) => n.top + n.height / 2 - hostBox.top);
      top = centers[0];
      height = centers[centers.length - 1] - top;
      const x = rules[0].getBoundingClientRect().left - hostBox.left + 5.6;
      track.style.left = `${x}px`;
      track.style.top = `${top}px`;
      track.style.height = `${height}px`;
      track.hidden = false;
      root.classList.add("hb-thread");
      update();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    let measureFrame = requestAnimationFrame(measure);
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(measureFrame);
      measureFrame = requestAnimationFrame(measure);
    });
    ro.observe(host);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mq.addEventListener("change", measure);

    return () => {
      cancelAnimationFrame(measureFrame);
      if (frame) cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener("change", measure);
      off();
    };
  }, [pathname]);

  return (
    <div ref={trackRef} className="hb-thread-track" aria-hidden="true" hidden>
      <div ref={fillRef} className="hb-thread-fill" />
    </div>
  );
}
