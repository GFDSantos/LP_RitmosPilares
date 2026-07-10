import "./Diferenciais.css";
import empreendimento from "../../data/empreendimento";

function Diferenciais() {

  return (
    <section className="diferenciais">
      <h2>
        Por que escolher o Saudosa Praça Onze?
      </h2>
      <div className="diferenciais-grid">
        {empreendimento.diferenciais.map((item, index) => (
          <div
            key={index}
            className="diferencial-card"
          >
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Diferenciais;