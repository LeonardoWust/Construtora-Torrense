import type { ReactNode } from "react";
import Rule from "./Rule";
import KeyDivider from "./KeyDivider";

type Props = {
  n: string;
  id: string;
  eyebrow: string;
  title: ReactNode;
  text: ReactNode;
  tone?: "dark" | "sand";
  children: ReactNode;
};

/** Faixa de chamada final: divisor da chave, título à esquerda, texto e ação à direita. */
export default function CtaBand({ n, id, eyebrow, title, text, tone = "dark", children }: Props) {
  return (
    <section className={`hb-wrap hb-section hb-${tone} hb-cta`} aria-labelledby={id}>
      <div className="hb-row">
        <Rule n={n} />
        <KeyDivider />
        <div className="hb-cta__head">
          <p className="hb-eyebrow">{eyebrow}</p>
          <h2 className="hb-h2" id={id}>
            {title}
          </h2>
        </div>
        <div className="hb-cta__text">
          <p className="hb-lead">{text}</p>
          <div className="hb-cta__actions">{children}</div>
        </div>
      </div>
    </section>
  );
}
