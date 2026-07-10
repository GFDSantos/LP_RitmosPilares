import "./Hero.css";
import empreendimento from "../../data/empreendimento";

function Hero({
  abrirFormulario
}) {

  return (
    <section className="hero">
      <div className="hero-content">

        <p className="hero-badge">
          {empreendimento.badge}
        </p>
        <h1>
          {empreendimento.headline}
        </h1>
        <h2>
          {empreendimento.nome}
        </h2>
        <p>
          {empreendimento.subtitulo}
        </p>
      </div>

      <div className="hero-image">
        <img
          src={empreendimento.heroImagem}
          alt={empreendimento.nome}
        />
      </div>
    </section>
  );
}

export default Hero;