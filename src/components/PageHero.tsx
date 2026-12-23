import type { ReactNode } from "react";
import Rule from "./Rule";

type Props = {
  id: string;
  eyebrow: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  top?: ReactNode;
  children?: ReactNode;
};

/** Topo escuro das páginas internas, no mesmo desenho do hero da Home. */
export default function PageHero({ id, eyebrow, title, lead, actions, top, children }: Props) {
  return (
    <section className={"hb-wrap hb-dark hb-hero" + (children ? "" : " hb-hero--bare")} aria-labelledby={id}>
      <div className="hb-row">
        <Rule n="01" />
        <div className="hb-hero__top">
          {top}
          <p className="hb-eyebrow">{eyebrow}</p>
        </div>
        <h1 className="hb-h1 hb-hero__title" id={id}>
          {title}
        </h1>
        {(lead || actions) && (
          <div className="hb-hero__aside">
            {lead && <p className="hb-lead">{lead}</p>}
            {actions && <div className="hb-hero__actions">{actions}</div>}
          </div>
        )}
      </div>
      {children}
    </section>
  );
}
