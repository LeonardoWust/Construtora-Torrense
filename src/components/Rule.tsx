export default function Rule({ n }: { n: string }) {
  return (
    <div className="hb-rule" aria-hidden="true">
      <span className="hb-rule__num">{n}</span>
      <span className="hb-rule__line" />
    </div>
  );
}
