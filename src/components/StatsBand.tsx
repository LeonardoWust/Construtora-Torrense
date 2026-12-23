import Rule from "./Rule";

export type Stat = { num: string; label: string; aConfirmar?: boolean };

/** Faixa preta de números, sem contagem animada. */
export default function StatsBand({ n, items }: { n: string; items: Stat[] }) {
  return (
    <section className="hb-wrap hb-dark hb-stats" aria-label="A Torrense em números">
      <div className="hb-row">
        <Rule n={n} />
        <dl className="hb-stats__list">
          {items.map((s) => (
            <div className="hb-stat" key={s.label}>
              <dt className="hb-stat__label">{s.label}</dt>
              <dd className="hb-stat__num">{s.num}</dd>
              {s.aConfirmar && (
                <dd className="hb-stat__flag">
                  <span className="hb-diamond" aria-hidden="true" />
                  Dado a confirmar
                </dd>
              )}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
