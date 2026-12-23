import { useParams, Link, Navigate } from "react-router-dom";
import EmpCard from "../components/EmpCard";
import EmpGallery from "../components/EmpGallery";
import PageHero from "../components/PageHero";
import Rule from "../components/Rule";
import WhatsAppButton from "../components/WhatsAppButton";
import { waLink } from "../data/contato";
import { STATUS_LABEL, PENDENTE } from "../data/empreendimentos";
import { useEmpreendimentos } from "../context/EmpreendimentosContext";

export default function EmpreendimentoDetalhe() {
  const { id } = useParams<{ id: string }>();
  const { empreendimentos } = useEmpreendimentos();

  const emp = empreendimentos.find((e) => e.id === id);
  if (!emp) return <Navigate to="/empreendimentos" replace />;

  const outros = empreendimentos.filter((e) => e.id !== emp.id).slice(0, 3);
  const waHref = waLink(emp.whatsappMsg, emp.whatsapp || undefined);
  const statusLabel = STATUS_LABEL[emp.status] ?? PENDENTE;

  const local = emp.bairro ? `${emp.bairro} · ${emp.cidade || PENDENTE}` : emp.cidade || PENDENTE;
  const ficha: [string, string][] = [
    ["Cidade", emp.cidade],
    ["Bairro", emp.bairro || ""],
    ["Metragem", emp.metragem],
    ["Dormitórios", emp.dormitorios],
    ["Vagas", emp.vagas],
    ["Andares", emp.andares],
    ["Unidades", emp.unidades],
    ["Status", statusLabel],
  ];

  return (
    <div className="hb-home">
      <PageHero
        id="pd-title"
        top={
          <nav className="pd-breadcrumb" aria-label="Trilha de navegação">
            <ol>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/empreendimentos">Empreendimentos</Link>
              </li>
              <li aria-current="page">{emp.nome}</li>
            </ol>
          </nav>
        }
        eyebrow={`${statusLabel} · ${local}`}
        title={emp.nome}
        actions={
          <>
            <WhatsAppButton href={waHref} />
            <Link to="/empreendimentos" className="hb-link">
              Todos os empreendimentos
            </Link>
          </>
        }
      >
        <div className="pd-gallery">
          {emp.galeria.length > 0 ? (
            <EmpGallery
              images={emp.galeria.map((img, idx) => ({
                src: img.src,
                alt: `${emp.nome}: ${img.alt}`,
                badge: idx === 0 ? statusLabel : undefined,
              }))}
            />
          ) : (
            <div className="hb-pending pd-gallery__pending">Foto pendente</div>
          )}
        </div>
      </PageHero>

      <section className="hb-wrap hb-section hb-sand" aria-labelledby="pd-sobre-title">
        <div className="hb-row">
          <Rule n="02" />
          <div className="pd-main">
            <p className="hb-eyebrow">O empreendimento</p>
            <h2 className="hb-h2" id="pd-sobre-title">
              Sobre o empreendimento
            </h2>
            <p className="pd-desc">{emp.descricao || PENDENTE}</p>

            <h3 className="hb-h3 pd-subtitle">Diferenciais</h3>
            {emp.diferenciais.length > 0 ? (
              <ul className="pd-difs">
                {emp.diferenciais.map((d, i) => (
                  <li key={i}>
                    <span className="hb-diamond" aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="pd-desc">{PENDENTE}</p>
            )}
          </div>

          <aside className="pd-side" aria-label="Ficha técnica e contato">
            <h2 className="hb-h3 pd-subtitle">Ficha técnica</h2>
            <dl className="pd-ficha">
              {ficha.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v || PENDENTE}</dd>
                </div>
              ))}
            </dl>
            <div className="pd-cta">
              <p className="pd-cta__title">Tenho interesse</p>
              <p className="pd-cta__text">
                Fale agora com a nossa equipe e tire as suas dúvidas sobre este empreendimento.
              </p>
              <WhatsAppButton href={waHref} className="pd-cta__btn" />
            </div>
          </aside>
        </div>
      </section>

      {outros.length > 0 && (
        <section className="hb-wrap hb-section hb-paper" aria-labelledby="pd-outros-title">
          <div className="hb-row">
            <Rule n="03" />
            <div className="hb-emps__intro">
              <p className="hb-eyebrow">Portfólio</p>
              <h2 className="hb-h2" id="pd-outros-title">
                Outros empreendimentos
              </h2>
            </div>
            <Link to="/empreendimentos" className="hb-link hb-emps__all">
              Ver todos os empreendimentos
            </Link>
          </div>
          <ol className="hb-row pe-list">
            {outros.map((e) => (
              <li key={e.id} className="pe-item">
                <EmpCard emp={e} />
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}
