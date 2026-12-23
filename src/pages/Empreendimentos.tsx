import { useState } from "react";
import { Link } from "react-router-dom";
import EmpCard from "../components/EmpCard";
import PageHero from "../components/PageHero";
import Rule from "../components/Rule";
import CtaBand from "../components/CtaBand";
import WhatsAppButton from "../components/WhatsAppButton";
import { waLink } from "../data/contato";
import { useEmpreendimentos } from "../context/EmpreendimentosContext";

type Filter = "todos" | "na-planta" | "em-construcao" | "pronto";

const FILTROS: { id: Filter; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "na-planta", label: "Na planta" },
  { id: "em-construcao", label: "Em construção" },
  { id: "pronto", label: "Prontos" },
];

export default function Empreendimentos() {
  const [filter, setFilter] = useState<Filter>("todos");
  const { empreendimentos } = useEmpreendimentos();

  const lista = filter === "todos" ? empreendimentos : empreendimentos.filter((e) => e.status === filter);
  const total = lista.length;

  return (
    <div className="hb-home">
      <PageHero
        id="pe-title"
        eyebrow="Portfólio completo"
        title="Empreendimentos"
        lead="Do lançamento ao imóvel pronto para morar. Encontre o imóvel certo para você."
        actions={<WhatsAppButton />}
      />

      <section className="hb-wrap hb-section hb-sand" aria-labelledby="pe-lista-title">
        <div className="hb-row">
          <Rule n="02" />
          <h2 className="sr-only" id="pe-lista-title">
            Lista de empreendimentos
          </h2>
          <div className="pe-toolbar">
            <div className="pe-filters" role="group" aria-label="Filtrar empreendimentos por status">
              {FILTROS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={"pe-filter" + (filter === f.id ? " is-active" : "")}
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <p className="pe-count" aria-live="polite">
              {total === 1 ? "1 empreendimento" : `${total} empreendimentos`}
            </p>
          </div>
        </div>

        {total === 0 ? (
          <div className="hb-row">
            <div className="pe-empty">
              <h3 className="hb-h3">Nenhum empreendimento encontrado</h3>
              <p>
                Tente outro filtro ou{" "}
                <Link to="/contato" className="hb-link">
                  entre em contato
                </Link>
                .
              </p>
            </div>
          </div>
        ) : (
          <ol className="hb-row pe-list">
            {lista.map((emp) => (
              <li key={emp.id} className="pe-item">
                <EmpCard emp={emp} />
              </li>
            ))}
          </ol>
        )}
      </section>

      <CtaBand
        n="03"
        id="pe-cta-title"
        eyebrow="Atendimento"
        title="Não encontrou o que procura?"
        text="Entre em contato e a nossa equipe ajuda você a encontrar o empreendimento certo."
      >
        <WhatsAppButton
          href={waLink("Olá! Busco um imóvel Torrense e gostaria de mais informações.")}
          label="Falar com a equipe"
        />
      </CtaBand>
    </div>
  );
}
