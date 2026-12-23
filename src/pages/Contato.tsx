import { Link } from "react-router-dom";
import Rule from "../components/Rule";
import Reveal from "../components/Reveal";
import CtaBand from "../components/CtaBand";
import WhatsAppButton from "../components/WhatsAppButton";
import { waLink } from "../data/contato";
import fotoHall800 from "../assets/fotos/dom-pedro-hall-vertical-800.jpg";
import fotoHall1280 from "../assets/fotos/dom-pedro-hall-vertical-1280.jpg";

export default function Contato() {
  return (
    <div className="hb-home">
      {/* 01 ATENDIMENTO */}
      <section className="hb-wrap hb-dark hb-hero hb-hero--bare pc-hero" aria-labelledby="pc-title">
        <div className="hb-row">
          <Rule n="01" />
          <div className="pc-main">
            <p className="hb-eyebrow">Fale conosco</p>
            <h1 className="hb-h1 hb-hero__title" id="pc-title">
              Estamos prontos para atender você.
            </h1>
            <p className="hb-lead pc-lead">
              A forma mais rápida de falar com a nossa equipe é pelo WhatsApp. Clique abaixo e tire as suas dúvidas
              em tempo real.
            </p>
            <div className="hb-hero__actions">
              <WhatsAppButton
                href={waLink("Olá! Acessei o site da Torrense e gostaria de mais informações.")}
                label="Iniciar conversa no WhatsApp"
              />
            </div>
            <p className="pc-horario">
              <span className="hb-diamond" aria-hidden="true" />
              Seg a sex: 8h às 18h · Sáb: 8h às 12h
            </p>

            <h2 className="pc-canais__title">Outros canais</h2>
            <dl className="pc-canais">
              <div>
                <dt>Telefone</dt>
                <dd>
                  <a href="tel:+5515999999999">(15) 9 9999-9999</a>
                </dd>
              </div>
              <div>
                <dt>E-mail</dt>
                <dd>
                  <a href="mailto:contato@torrense.com.br">contato@torrense.com.br</a>
                </dd>
              </div>
              <div>
                <dt>Local</dt>
                <dd>Torres, RS</dd>
              </div>
            </dl>
          </div>
          <figure className="pc-media">
            <Reveal corner="br" immediate delay=".3s">
            <img
              className="hb-chamfer-br"
              src={fotoHall1280}
              srcSet={`${fotoHall800} 800w, ${fotoHall1280} 1280w`}
              sizes="(min-width: 768px) 40vw, 92vw"
              width={1280}
              height={1600}
              alt="Hall de entrada dos Edifícios Dom Pedro I e II, com poltronas, espelhos ovais e plantas"
              loading="eager"
              decoding="async"
            />
            </Reveal>
            <figcaption className="hb-figcap pc-figcap">
              <span className="hb-diamond" aria-hidden="true" />
              Hall de entrada · Dom Pedro I e II
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 02 PORTFÓLIO */}
      <CtaBand
        n="02"
        id="pc-port-title"
        tone="sand"
        eyebrow="Nosso portfólio"
        title="Conheça nossos empreendimentos"
        text="Antes de entrar em contato, explore os nossos projetos e encontre o que mais combina com você."
      >
        <Link to="/empreendimentos" className="hb-btn hb-btn--gold">
          Ver todos os empreendimentos
        </Link>
      </CtaBand>
    </div>
  );
}
