import "./Lazer.css";
import empreendimento from "../../data/empreendimento";

function Lazer() {
  return (
    <section className="lazer">
      <span className="lazer-tag">
        ÁREA DE LAZER
      </span>
      <h2>
        Lazer pensado para todas as idades
      </h2>
      <p className="lazer-texto">
        O Saudosa Praça Onze oferece espaços planejados para proporcionar
        conforto, bem-estar e momentos inesquecíveis com sua família e amigos.
      </p>
      <div className="lazer-grid">
        {empreendimento.lazer.map((foto, index) => (
          <div
            key={index}
            className="lazer-card"
          >
            <img
              src={foto}
              alt={`Lazer ${index + 1}`}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Lazer;