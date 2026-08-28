import { useEffect, useRef } from "react";
import "./Navbar.css";
import empreendimento from "../../data/empreendimento";

function Navbar({
  abrirFormulario,
  abrirSimulacao,
}) {
  const navRef = useRef(null);

  useEffect(() => {
    const updateNavbarHeight = () => {
      if (navRef.current) {
        document.documentElement.style.setProperty(
          "--navbar-height",
          `${navRef.current.offsetHeight}px`
        );
      }
    };

    updateNavbarHeight();
    window.addEventListener("resize", updateNavbarHeight);

    return () => {
      window.removeEventListener("resize", updateNavbarHeight);
    };
  }, []);

  return (
    <header className="navbar" ref={navRef}>

      {/* Logos */}
      <div className="navbar-brand">

        <img
          src={empreendimento.logos.mrv}
          alt="Cury"
          className="navbar-logo-cury"
        />

        <div className="navbar-divider"></div>

        <img
          src={empreendimento.logos.empreendimento}
          alt={empreendimento.nome}
          className="navbar-logo-empreendimento"
        />

      </div>

      {/* Ações */}
      <div className="navbar-actions">

        <button
          className="navbar-btn-simulacao"
          onClick={abrirSimulacao}
        >
          Solicitar Simulação
        </button>

        <button
          className="navbar-btn-atendimento"
          onClick={abrirFormulario}
        >
          Solicitar Atendimento
        </button>

      </div>

    </header>
  );
}

export default Navbar;