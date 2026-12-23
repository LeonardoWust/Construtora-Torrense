import useInView from "./useInView";

/** Os três filetes da chave da logo; se desenham quando entram na tela. */
export default function KeyDivider({
  className = "",
  instant = false,
  immediate = false,
}: {
  className?: string;
  instant?: boolean;
  immediate?: boolean;
}) {
  const [ref, inView] = useInView<SVGSVGElement>(instant, immediate);
  return (
    <svg
      ref={ref}
      className={`hb-key${inView ? " is-in" : ""}${instant ? " is-instant" : ""} ${className}`}
      viewBox="0 0 200 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="currentColor" strokeWidth="2" shapeRendering="crispEdges">
        <path pathLength={1} d="M0 1H199V15" />
        <path pathLength={1} d="M0 8H170V20" />
        <path pathLength={1} d="M0 15H141V23" />
      </g>
    </svg>
  );
}
