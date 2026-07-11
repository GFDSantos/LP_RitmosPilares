import "./Localizacao.css";
import empreendimento from "../../data/empreendimento";

function Localizacao() {
  return (
    <section className="localizacao">
      <div className="localizacao-texto">
        <span className="localizacao-tag">
          LOCALIZAÇÃO PRIVILEGIADA
        </span>

        <h2>Conectado ao Melhor do Rio</h2>

        <p>
          Morar no Saudosa Praça XI é viver em uma das regiões mais estratégicas
          do Rio de Janeiro. Com fácil acesso ao Metrô, VLT, ônibus e às
          principais vias da cidade, você chega rapidamente ao Centro, Zona Sul,
          Região Portuária e diversos polos de trabalho, estudo e lazer.
        </p>

        <p>
          Além da excelente mobilidade, a região oferece ampla infraestrutura de
          comércio, serviços, hospitais, universidades e atrações culturais,
          proporcionando mais praticidade para o seu dia a dia e grande potencial
          de valorização para quem deseja morar ou investir.
        </p>
      </div>

      <div className="localizacao-imagens">
        <img
          src={empreendimento.localizacao[0]}
          alt="Entorno do empreendimento"
        />

        <img
          src={empreendimento.localizacao[1]}
          alt="Mapa da localização"
        />
      </div>
    </section>
  );
}

export default Localizacao;