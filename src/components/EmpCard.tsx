import { Link } from "react-router-dom";
import type { Empreendimento } from "../data/empreendimentos";
import { STATUS_LABEL, PENDENTE } from "../data/empreendimentos";
import Reveal from "./Reveal";

type Props = {
  emp: Empreendimento;
  /** Destaque: foto 3:2 sem chanfro. Padrão: foto 4:5 com chanfro inferior direito. */
  feature?: boolean;
};

/** Item de empreendimento: o bloco inteiro é um link. Usado na Home e nas páginas de empreendimentos. */
export default function EmpCard({ emp, feature = false }: Props) {
  const foto = emp.galeria?.[0];
  const chamfer = feature ? "" : " hb-chamfer-br";

  return (
    <Link to={`/empreendimentos/${emp.id}`} className="hb-emp__link">
      <div className="hb-emp__media">
        <Reveal corner={feature ? "tl" : "br"}>
        {foto ? (
          <img
            className={"hb-emp__img" + chamfer}
            src={foto.src}
            alt={`${emp.nome}: ${foto.alt}`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className={"hb-pending" + chamfer}>Foto pendente</div>
        )}
        </Reveal>
      </div>
      <div className="hb-emp__body">
        <p className="hb-emp__status">
          <span className="hb-diamond" aria-hidden="true" />
          {STATUS_LABEL[emp.status] ?? PENDENTE}
        </p>
        <p className="hb-emp__city">{emp.bairro ? `${emp.bairro} · ${emp.cidade || PENDENTE}` : emp.cidade || PENDENTE}</p>
        <h3 className="hb-h3 hb-emp__name">{emp.nome}</h3>
        <dl className="hb-emp__specs">
          <div>
            <dt>Área</dt>
            <dd>{emp.metragem || PENDENTE}</dd>
          </div>
          <div>
            <dt>Dormitórios</dt>
            <dd>{emp.dormitorios || PENDENTE}</dd>
          </div>
          <div>
            <dt>Vagas</dt>
            <dd>{emp.vagas || PENDENTE}</dd>
          </div>
        </dl>
        <span className="hb-emp__cta">Ver empreendimento</span>
      </div>
    </Link>
  );
}
