import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import logoImg from "@/imports/ChatGPT_Image_31_de_ago._de_2026__23_30_22.png";

const WHATSAPP_URL =
  "https://wa.me/5515999999999?text=Ol%C3%A1%2C+gostaria+de+saber+mais+sobre+os+empreendimentos+Torrense.";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/empreendimentos", label: "Empreendimentos", end: false },
  { to: "/quem-somos", label: "Quem Somos", end: false },
  { to: "/contato", label: "Contato", end: false },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <nav className={"nav" + (scrolled ? " is-scrolled" : "")} aria-label="Principal">
        <div className="nav__inner">
          <NavLink to="/" className="nav__logo" onClick={() => setOpen(false)}>
            <img src={logoImg} alt="Torrense Construtora e Incorporadora" className="nav__logo-img" />
          </NavLink>

          <ul className="nav__links">
            {LINKS.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.end} className={({ isActive }) => "nav__link" + (isActive ? " active" : "")}>
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li>
              <a href={WHATSAPP_URL} className="nav__cta" target="_blank" rel="noopener noreferrer">
                Fale Conosco
                <span className="sr-only"> pelo WhatsApp (abre em nova aba)</span>
              </a>
            </li>
          </ul>

          <button
            type="button"
            id="menu-toggle"
            className="nav__hamburger"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </nav>

      <div id="menu-mobile" className={"nav__mobile" + (open ? " is-open" : "")}>
        {LINKS.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            className={({ isActive }) => "nav__mobile-link" + (isActive ? " active" : "")}
            onClick={() => setOpen(false)}
          >
            {l.label}
          </NavLink>
        ))}
        <a
          href={WHATSAPP_URL}
          className="nav__cta"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
        >
          Falar no WhatsApp
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      </div>
    </>
  );
}
