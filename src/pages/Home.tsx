import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useEmpreendimentos } from "../context/EmpreendimentosContext";
import EmpCard from "../components/EmpCard";
import { PENDENTE, type Empreendimento } from "../data/empreendimentos";
import Rule from "../components/Rule";
import Reveal from "../components/Reveal";
import KeyDivider from "../components/KeyDivider";
import ClimbStage from "../components/ClimbStage";
import WhatsAppButton from "../components/WhatsAppButton";
import StatsBand from "../components/StatsBand";
import CtaBand from "../components/CtaBand";
import aboutImg800 from "../assets/fotos/imperador-fachada-800.jpg";
import aboutImg1280 from "../assets/fotos/imperador-fachada-1280.jpg";
import obraImperador from "../assets/fotos/obra-imperador-entrada-640.jpg";
import obraDomPedro from "../assets/fotos/obra-dom-pedro-torres-640.jpg";
import galImpHall800 from "../assets/fotos/gal-imperador-hall-800.jpg";
import galImpHall1600 from "../assets/fotos/gal-imperador-hall-1600.jpg";
import galDpPiscina800 from "../assets/fotos/gal-dom-pedro-piscina-800.jpg";
import galDpPiscina1600 from "../assets/fotos/gal-dom-pedro-piscina-1600.jpg";
import galDpHall800 from "../assets/fotos/gal-dom-pedro-hall-800.jpg";
import galDpHall1600 from "../assets/fotos/gal-dom-pedro-hall-1600.jpg";
import galDpAcademia800 from "../assets/fotos/gal-dom-pedro-academia-800.jpg";
import galDpAcademia1600 from "../assets/fotos/gal-dom-pedro-academia-1600.jpg";
import galDpInfantil800 from "../assets/fotos/gal-dom-pedro-espaco-infantil-800.jpg";
import galDpInfantil1600 from "../assets/fotos/gal-dom-pedro-espaco-infantil-1600.jpg";
import galImpTerraco800 from "../assets/fotos/gal-imperador-terraco-800.jpg";
import galImpTerraco1600 from "../assets/fotos/gal-imperador-terraco-1600.jpg";

type Obra = {
  nome: string;
  ano: string;
  tipo: string;
  local: string;
  nota?: string;
  foto?: { src: string; alt: string };
  /** id da página do empreendimento, quando ela existe */
  id?: string;
};

const OBRAS: Obra[] = [
  {
    nome: "Edifício Residencial Imperador",
    ano: "2013",
    tipo: "Edifício residencial",
    local: PENDENTE,
    nota: "Primeiro grande empreendimento",
    id: "residencial-imperador",
    foto: { src: obraImperador, alt: "Porta de entrada do Edifício Residencial Imperador, com o nome do prédio no capacho" },
  },
  {
    nome: "Edifícios Dom Pedro I e II",
    ano: "2020",
    tipo: "Edifícios residenciais",
    local: "Passo de Torres, SC",
    id: "dom-pedro-i-e-ii",
    foto: { src: obraDomPedro, alt: "As duas torres dos Edifícios Dom Pedro I e II vistas de um gramado em frente" },
  },
  { nome: "Supermercado Bistek", ano: "2020", tipo: "Supermercado", local: "Torres, RS" },
  { nome: "Virgínia Business", ano: PENDENTE, tipo: PENDENTE, local: PENDENTE, nota: "Obras iniciadas em 2023" },
  { nome: "Academia Kirra", ano: PENDENTE, tipo: "Academia", local: PENDENTE, nota: "Obra mais recente" },
];

type Foto = { s800: string; s1600: string; alt: string; legenda: string; obra: string; id: string; extra?: string };

const GALERIA: Foto[] = [
  { s800: galImpHall800, s1600: galImpHall1600, legenda: "Hall de entrada", obra: "Residencial Imperador", id: "residencial-imperador",
    alt: "Hall de entrada do Residencial Imperador, com paredes revestidas, aparador e porta de vidro com moldura" },
  { s800: galDpPiscina800, s1600: galDpPiscina1600, legenda: "Piscinas", obra: "Dom Pedro I e II", id: "dom-pedro-i-e-ii", extra: "hb-chamfer-tl",
    alt: "Deck com piscina adulto e infantil entre as torres dos Edifícios Dom Pedro I e II" },
  { s800: galDpHall800, s1600: galDpHall1600, legenda: "Hall de entrada", obra: "Dom Pedro I e II", id: "dom-pedro-i-e-ii",
    alt: "Hall de entrada dos Edifícios Dom Pedro I e II, com espelhos ovais, poltronas e plantas" },
  { s800: galDpAcademia800, s1600: galDpAcademia1600, legenda: "Academia", obra: "Dom Pedro I e II", id: "dom-pedro-i-e-ii",
    alt: "Academia com bicicletas ergométricas, estação de musculação e piso emborrachado" },
  { s800: galDpInfantil800, s1600: galDpInfantil1600, legenda: "Espaço infantil", obra: "Dom Pedro I e II", id: "dom-pedro-i-e-ii",
    alt: "Espaço infantil com estantes em forma de casinha, mesinhas coloridas e brinquedos" },
  { s800: galImpTerraco800, s1600: galImpTerraco1600, legenda: "Terraço", obra: "Residencial Imperador", id: "residencial-imperador", extra: "hb-chamfer-br",
    alt: "Terraço do Residencial Imperador com escada de madeira e vista para a cidade" },
];

type Variant = "feature" | "left" | "right";

function EmpItem({ emp, variant }: { emp: Empreendimento; variant: Variant }) {
  return (
    <li className={`hb-emp hb-emp--${variant}`}>
      <EmpCard emp={emp} feature={variant === "feature"} />
    </li>
  );
}

export default function Home() {
  const { empreendimentos } = useEmpreendimentos();
  const destaques = empreendimentos.filter((e) => e.destaque).slice(0, 3);
  const lista = destaques.length ? destaques : empreendimentos.slice(0, 3);
  const variants: Variant[] = ["feature", "left", "right"];
  // Links da Home só para empreendimentos que existem na lista atual (o admin pode apagar ou renomear)
  const existe = new Set(empreendimentos.map((e) => e.id));
  const linkDe = (id?: string) => (id && existe.has(id) ? `/empreendimentos/${id}` : undefined);

  // A abertura (chave + foto) roda uma vez por visita.
  const [introVista] = useState(() => {
    try {
      return sessionStorage.getItem("hb-intro") === "1";
    } catch {
      return false;
    }
  });
  useEffect(() => {
    try {
      sessionStorage.setItem("hb-intro", "1");
    } catch {
      /* navegação privada sem storage: segue sem memorizar */
    }
  }, []);

  return (
    <div className="hb-home">
      {/* 01 HERO */}
      <section
        className={"hb-wrap hb-dark hb-hero " + (introVista ? "hb-intro-skip" : "hb-intro")}
        id="inicio"
        aria-labelledby="hb-hero-title"
      >
        <div className="hb-row">
          <Rule n="01" />
          <div className="hb-hero__top">
            <KeyDivider className="hb-hero__key" instant={introVista} immediate />
            <p className="hb-eyebrow">Construtora &amp; Incorporadora · Torres, RS</p>
          </div>
          <h1 className="hb-h1 hb-hero__title" id="hb-hero-title">
            Edifícios de Torres, do projeto à entrega das chaves.
          </h1>
          <div className="hb-hero__aside">
            <p className="hb-lead">
              Prédios residenciais, condomínios e obras comerciais com projeto cuidadoso, acabamento de
              alto padrão e endereço bem escolhido.
            </p>
            <div className="hb-hero__actions">
              <WhatsAppButton />
              <Link to="/empreendimentos" className="hb-link">
                Ver empreendimentos
              </Link>
            </div>
          </div>
        </div>
      </section>
      <ClimbStage instant={introVista} linkTo={linkDe("dom-pedro-i-e-ii")} />

      {/* 02 NÚMEROS */}
      <StatsBand
        n="02"
        items={[
          { num: "1990", label: "Ano de fundação" },
          { num: "20+", label: "Empreendimentos", aConfirmar: true },
          { num: "2.500", label: "Famílias atendidas", aConfirmar: true },
        ]}
      />

      {/* 03 QUEM SOMOS */}
      <section className="hb-wrap hb-section hb-sand hb-about" id="sobre" aria-labelledby="hb-about-title">
        <div className="hb-row">
          <Rule n="03" />
          <figure className="hb-about__media">
            <Reveal corner="br">
            <img
              className="hb-about__img hb-chamfer-br"
              src={aboutImg1280}
              srcSet={`${aboutImg800} 800w, ${aboutImg1280} 1280w`}
              sizes="(min-width: 768px) 46vw, 92vw"
              width={1280}
              height={1600}
              alt="Fachada do Edifício Residencial Imperador: torre de apartamentos com sacadas de vidro sobre base de tijolo aparente e lojas no térreo"
              loading="lazy"
              decoding="async"
            />
            </Reveal>
            <figcaption className="hb-figcap">
              <span className="hb-diamond" aria-hidden="true" />
              Desde 1990 · Torres, RS
            </figcaption>
          </figure>
          <div className="hb-about__text">
            <h2 className="hb-h2" id="hb-about-title">
              Começamos vendendo material de construção. Hoje entregamos edifícios.
            </h2>
            <p>
              A Torrense nasceu em Torres, em 1990, como casa de materiais de construção, e logo passou a
              erguer residências de pequeno porte. Em 2013 entregou seu primeiro grande empreendimento, o
              Edifício Residencial Imperador.
            </p>
            <p>
              Depois vieram os edifícios Dom Pedro I e Dom Pedro II, em Passo de Torres, o supermercado
              Bistek de Torres e o Virgínia Business. A obra mais recente é a academia Kirra.
            </p>
            <Link to="/quem-somos" className="hb-btn hb-btn--dark">
              Nossa história
            </Link>
          </div>
        </div>
      </section>

      {/* 04 OBRAS ENTREGUES */}
      <section className="hb-wrap hb-section hb-paper hb-obras" aria-labelledby="hb-obras-title">
        <div className="hb-row">
          <Rule n="04" />
          <div className="hb-obras__intro">
            <p className="hb-eyebrow">Trajetória</p>
            <h2 className="hb-h2" id="hb-obras-title">
              Nossas obras
            </h2>
          </div>
          <p className="hb-lead hb-obras__lead">
            Do primeiro grande edifício, entregue em 2013, à obra mais recente.
          </p>
        </div>
        <ol className="hb-row hb-obras__list">
          {OBRAS.map((o) => (
            <li key={o.nome} className={"hb-obra" + (linkDe(o.id) ? " has-link" : "")}>
              <div className="hb-obra__thumb">
                {o.foto ? (
                  <img src={o.foto.src} alt={o.foto.alt} width={640} height={480} loading="lazy" decoding="async" />
                ) : (
                  <div className="hb-pending">Foto pendente</div>
                )}
              </div>
              <p className={"hb-obra__ano" + (o.ano === PENDENTE ? " is-pending" : "")}>{o.ano}</p>
              <div className="hb-obra__main">
                {o.nota && (
                  <p className="hb-obra__nota">
                    <span className="hb-diamond" aria-hidden="true" />
                    {o.nota}
                  </p>
                )}
                <h3 className="hb-h3 hb-obra__nome">
                  {linkDe(o.id) ? (
                    <Link to={linkDe(o.id)!} className="hb-obra__link">
                      {o.nome}
                    </Link>
                  ) : (
                    o.nome
                  )}
                </h3>
                {linkDe(o.id) && (
                  <span className="hb-obra__cta" aria-hidden="true">
                    Ver empreendimento
                  </span>
                )}
              </div>
              <dl className="hb-obra__info">
                <div>
                  <dt>Tipo</dt>
                  <dd>{o.tipo}</dd>
                </div>
                <div>
                  <dt>Local</dt>
                  <dd>{o.local}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </section>

      {/* 05 ACABAMENTO */}
      <section className="hb-wrap hb-section hb-dark hb-gal" aria-labelledby="hb-gal-title">
        <div className="hb-row">
          <Rule n="05" />
          <div className="hb-gal__intro">
            <p className="hb-eyebrow">Acabamento</p>
            <h2 className="hb-h2" id="hb-gal-title">
              Áreas comuns de edifícios que já entregamos.
            </h2>
          </div>
          <p className="hb-lead hb-gal__lead">
            Fotos do Residencial Imperador e dos Edifícios Dom Pedro I e II, como estão hoje.
          </p>
        </div>
        <ul className="hb-row hb-gal__grid">
          {GALERIA.map((f, i) => (
            <li key={f.s800} className={`hb-gal__item hb-gal__item--${i + 1}`}>
              {(() => {
                const figura = (
              <figure>
                <Reveal corner={f.extra === "hb-chamfer-br" ? "br" : "tl"} blueprint delay={`${(i % 3) * 0.15}s`}>
                <img
                  className={f.extra}
                  src={f.s1600}
                  srcSet={`${f.s800} 800w, ${f.s1600} 1600w`}
                  sizes="(min-width: 768px) 60vw, 100vw"
                  alt={f.alt}
                  loading="lazy"
                  decoding="async"
                />
                </Reveal>
                <figcaption className="hb-gal__cap">
                  <span>{f.legenda}</span> · {f.obra}
                </figcaption>
              </figure>
                );
                const href = linkDe(f.id);
                return href ? (
                  <Link to={href} className="hb-gal__link">
                    {figura}
                  </Link>
                ) : (
                  figura
                );
              })()}
            </li>
          ))}
        </ul>
      </section>

      {/* 06 EMPREENDIMENTOS */}
      <section className="hb-wrap hb-section hb-sand hb-emps" id="empreendimentos" aria-labelledby="hb-emps-title">
        <div className="hb-row">
          <Rule n="06" />
          <div className="hb-emps__intro">
            <p className="hb-eyebrow">Portfólio</p>
            <h2 className="hb-h2" id="hb-emps-title">
              Empreendimentos em destaque
            </h2>
            <p className="hb-lead">Do lançamento ao imóvel pronto para morar.</p>
          </div>
          <Link to="/empreendimentos" className="hb-link hb-emps__all">
            Ver todos os empreendimentos
          </Link>
        </div>
        <ol className="hb-row hb-emps__list">
          {lista.map((emp, i) => (
            <EmpItem key={emp.id} emp={emp} variant={variants[i]} />
          ))}
        </ol>
      </section>

      {/* 07 CTA */}
      <CtaBand
        n="07"
        id="hb-cta-title"
        eyebrow="Atendimento"
        title="Fale direto com a Torrense pelo WhatsApp."
        text="Tire dúvidas sobre plantas, valores e condições de pagamento com a nossa equipe."
      >
        <WhatsAppButton />
      </CtaBand>
    </div>
  );
}
