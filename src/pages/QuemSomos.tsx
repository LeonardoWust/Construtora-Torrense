import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import Rule from "../components/Rule";
import Reveal from "../components/Reveal";
import StatsBand from "../components/StatsBand";
import CtaBand from "../components/CtaBand";
import heroImg1200 from "../assets/fotos/imperador-fachada-horizontal-1200.jpg";
import heroImg1800 from "../assets/fotos/imperador-fachada-horizontal-1800.jpg";
import heroImg2400 from "../assets/fotos/imperador-fachada-horizontal-2400.jpg";
import histImg800 from "../assets/fotos/dom-pedro-torres-vertical-800.jpg";
import histImg1280 from "../assets/fotos/dom-pedro-torres-vertical-1280.jpg";

const VALORES = [
  {
    nome: "Excelência",
    texto:
      "Cada detalhe é revisado com rigor técnico e artístico. Não entregamos apenas imóveis: entregamos obras que resistem ao tempo.",
  },
  {
    nome: "Integridade",
    texto:
      "Transparência em cada etapa. Nossos clientes acompanham o progresso das obras com canais diretos de comunicação.",
  },
  {
    nome: "Inovação",
    texto:
      "Incorporamos tecnologias construtivas de ponta, incluindo certificações ambientais e sistemas de automação residencial.",
  },
  {
    nome: "Legado",
    texto:
      "Construímos pensando nas próximas gerações. Cada empreendimento valoriza o bairro onde está inserido e perdura por décadas.",
  },
];

const LINHA_DO_TEMPO = [
  {
    ano: "1990",
    titulo: "Nasce a Torrense",
    texto: "Começou como casa de materiais de construção e logo passou a construir residências de pequeno porte.",
  },
  {
    ano: "2013",
    titulo: "O primeiro grande empreendimento",
    texto: "Construção do Edifício Residencial Imperador, o primeiro grande empreendimento da Torrense.",
  },
  {
    ano: "2020",
    titulo: "Grandes entregas",
    texto:
      "Finalização dos edifícios Dom Pedro I e Dom Pedro II, em Passo de Torres (SC), e do supermercado Bistek, em Torres (RS).",
  },
  {
    ano: "2023",
    titulo: "Expansão do portfólio",
    texto: "Início das obras do Virgínia Business e planejamento do supermercado Bistek em Tramandaí.",
  },
  {
    ano: "Hoje",
    titulo: "Alto padrão e inovação",
    texto:
      "Atuamos no segmento de alto padrão, com projetos que combinam design contemporâneo, tecnologia de construção e sustentabilidade.",
  },
];

export default function QuemSomos() {
  const anos = new Date().getFullYear() - 1990;

  return (
    <div className="hb-home">
      <PageHero
        id="qs-title"
        eyebrow="Nossa empresa"
        title="Quem somos"
        lead="Uma construtora de Torres que une qualidade, beleza e solidez em cada empreendimento."
        actions={
          <Link to="/empreendimentos" className="hb-link">
            Ver empreendimentos
          </Link>
        }
      >
        <figure className="hb-hero__media">
          <Reveal corner="tl" immediate delay=".3s">
          <img
            className="hb-hero__img hb-chamfer-tl"
            src={heroImg1800}
            srcSet={`${heroImg1200} 1200w, ${heroImg1800} 1800w, ${heroImg2400} 2400w`}
            sizes="(min-width: 768px) 96vw, 225vw"
            width={2400}
            height={1351}
            alt="Fachada do Edifício Residencial Imperador vista de baixo: torre de apartamentos com sacadas sobre base de tijolo aparente, sob céu azul"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          </Reveal>
          <figcaption className="hb-caption">
            <span className="hb-caption__label">Na foto</span>
            <span className="hb-caption__name">Edifício Residencial Imperador</span>
          </figcaption>
        </figure>
      </PageHero>

      {/* 02 HISTÓRIA */}
      <section className="hb-wrap hb-section hb-sand hb-about" aria-labelledby="qs-hist-title">
        <div className="hb-row">
          <Rule n="02" />
          <figure className="hb-about__media">
            <Reveal corner="br">
            <img
              className="hb-about__img hb-chamfer-br"
              src={histImg1280}
              srcSet={`${histImg800} 800w, ${histImg1280} 1280w`}
              sizes="(min-width: 768px) 46vw, 92vw"
              width={1280}
              height={1600}
              alt="As duas torres dos Edifícios Dom Pedro I e II vistas de um gramado, sob céu com nuvens"
              loading="lazy"
              decoding="async"
            />
            </Reveal>
            <figcaption className="hb-figcap">
              <span className="hb-diamond" aria-hidden="true" />
              Dom Pedro I e II · Passo de Torres, SC
            </figcaption>
          </figure>
          <div className="hb-about__text">
            <p className="hb-eyebrow">Nossa história</p>
            <h2 className="hb-h2" id="qs-hist-title">
              De casa de materiais de construção a construtora de edifícios.
            </h2>
            <p>
              A Torrense nasceu em Torres, em 1990, como casa de materiais de construção, e logo passou a erguer
              residências de pequeno porte. Em 2013 entregou seu primeiro grande empreendimento, o Edifício
              Residencial Imperador.
            </p>
            <p>
              Em 2020 finalizou os edifícios Dom Pedro I e Dom Pedro II, em Passo de Torres, e o supermercado Bistek
              de Torres. Em 2023 começaram as obras do Virgínia Business. A obra mais recente é a academia Kirra.
            </p>
            <p>
              Hoje, a Torrense é reconhecida pela excelência construtiva e pela relação de confiança e transparência
              que cultiva com cada cliente, parceiro e fornecedor.
            </p>
          </div>
        </div>
      </section>

      {/* 03 VALORES */}
      <section className="hb-wrap hb-section hb-dark" aria-labelledby="qs-val-title">
        <div className="hb-row">
          <Rule n="03" />
          <div className="qs-intro">
            <p className="hb-eyebrow">O que nos move</p>
            <h2 className="hb-h2" id="qs-val-title">
              Nossos valores
            </h2>
          </div>
        </div>
        <ol className="hb-row qs-valores">
          {VALORES.map((v, i) => (
            <li key={v.nome} className="qs-valor">
              <span className="qs-valor__num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="hb-h3 qs-valor__nome">{v.nome}</h3>
              <p className="qs-valor__texto">{v.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 04 LINHA DO TEMPO */}
      <section className="hb-wrap hb-section hb-paper" aria-labelledby="qs-tl-title">
        <div className="hb-row">
          <Rule n="04" />
          <div className="qs-intro">
            <p className="hb-eyebrow">Nossa trajetória</p>
            <h2 className="hb-h2" id="qs-tl-title">
              Linha do tempo
            </h2>
          </div>
        </div>
        <ol className="hb-row qs-tl">
          {LINHA_DO_TEMPO.map((t) => (
            <li key={t.ano} className="qs-tl__item">
              <p className="qs-tl__ano">{t.ano}</p>
              <div className="qs-tl__body">
                <h3 className="hb-h3 qs-tl__titulo">{t.titulo}</h3>
                <p className="qs-tl__texto">{t.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 05 NÚMEROS */}
      <StatsBand
        n="05"
        items={[
          { num: String(anos), label: "Anos de mercado" },
          { num: "20+", label: "Empreendimentos", aConfirmar: true },
          { num: "2.500", label: "Famílias atendidas", aConfirmar: true },
        ]}
      />

      {/* 06 CTA */}
      <CtaBand
        n="06"
        id="qs-cta-title"
        tone="sand"
        eyebrow="Portfólio"
        title="Pronto para conhecer nossos projetos?"
        text="Explore o nosso portfólio e encontre o empreendimento certo para você e a sua família."
      >
        <Link to="/empreendimentos" className="hb-btn hb-btn--gold">
          Ver empreendimentos
        </Link>
        <Link to="/contato" className="hb-btn hb-btn--dark">
          Fale conosco
        </Link>
      </CtaBand>
    </div>
  );
}
