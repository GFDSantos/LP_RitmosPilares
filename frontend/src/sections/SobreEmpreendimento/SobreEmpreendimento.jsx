import "./SobreEmpreendimento.css";
import empreendimento from "../../data/empreendimento";

function SobreEmpreendimento() {
  console.log(empreendimento);

  return (
    <section className="sobre">

      <div className="sobre-texto">

        <span className="sobre-tag">
          SOBRE O EMPREENDIMENTO
        </span>

       <h2>
          {empreendimento.tituloSobre}
       </h2>

       <p>
          {empreendimento.textoSobre}
       </p>

        <p>
          O Saudosa Praça Onze é um lançamento da Cury que une tradição,
          mobilidade e qualidade de vida em um dos endereços mais
          emblemáticos do Rio de Janeiro.

          Localizado na histórica Praça Onze, o empreendimento oferece
          estúdios e apartamentos de 1 e 2 quartos, projetados para quem
          deseja morar com conforto, praticidade e acesso rápido aos
          principais pontos da cidade.

          Com arquitetura contemporânea, lazer completo e rooftop, o
          projeto foi pensado para acompanhar o estilo de vida urbano,
          proporcionando bem-estar, segurança e conveniência em um bairro
          que vive um novo momento de valorização.
        </p>

      </div>

      <div className="sobre-imagem">

      <img
        src={empreendimento.sobreImagem}
        alt={empreendimento.nome}
      />

      </div>

    </section>
  );
}

export default SobreEmpreendimento;