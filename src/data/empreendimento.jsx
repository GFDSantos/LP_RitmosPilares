import logoMrv from "../assets/images/logos/logomrv.png";
import logoEmpreendimento from "../assets/images/logos/logoempreendimento.png";
import heroImagem from "../assets/images/hero/guaritaritmospilares.png";
import sobreImagem from "../assets/images/sobre/sobreritmospilares.png";
import implantacao from "../assets/images/galeria/implantacaotorresritmos.jpg";
import garden from "../assets/images/galeria/visualgardenritmos.png";
import suite from "../assets/images/galeria/suiteritmos.png";
import salaoFestas from "../assets/images/galeria/salaodefestasritmos.png";
import salaoPizza from "../assets/images/galeria/salaopizzaritmos.png";
import varanda from "../assets/images/galeria/varandaritmos.png";
import piscinasritmos from "../assets/images/lazer/vistaaereapiscinaritmos.png";
import piscina from "../assets/images/lazer/piscinasritmos.png";
import resumoLazer from "../assets/images/lazer/implantacaolazerritmos.png";
import entorno from "../assets/images/localizacao/maparitmospilares.png";
import vistaAerea from "../assets/images/localizacao/vistaaerearitmospilares.png";
import gardendoisqtossuitevaga from "../assets/images/plantas/gradendoisqtossuitevaga.jpg";
import doisqtosvaga from "../assets/images/plantas/doisqtosvaga.jpg";
import doisqtossuitevaga from "../assets/images/plantas/doisqtossuitevaga.jpg";

const empreendimento = {

  /* =========================
     IDENTIFICAÇÃO
  ========================= */
  nome: "Ritmos de Pilares",
  construtora: "MRV",

  /* =========================
     LOGOS
  ========================= */
  logos: {
    mrv: logoMrv,
    empreendimento: logoEmpreendimento,
  },

  /* =========================
     LOCALIZAÇÃO
  ========================= */
  localizacao: {
    bairro: "Pilares",
    cidade: "Rio de Janeiro",
  },

  /* =========================
     HERO
  ========================= */
  hero: {
    badge: "Apartamentos de 2 quartos com varanda",

    titulo:
      "Em Pilares, a vida tem ritmo.",

    subtitulo:
      "Um empreendimento completo, com estrutura, conforto e qualidade de vida para viver todas as fases da vida.",

    imagem: heroImagem,
  },

  /* =========================
     SOBRE O EMPREENDIMENTO
  ========================= */
  sobre: {
    titulo:
      "No seu ritmo, do seu jeito",

    texto:
      "Em Pilares, a vida tem ritmo. O Ritmos de Pilares foi pensado para quem quer conquistar seu primeiro apê e começar uma nova fase, criando sua própria história no seu ritmo. Um empreendimento completo, com conforto, lazer e espaços para viver, conviver e aproveitar cada momento.",

    imagem: sobreImagem,
    historiaImagem: null,
  },

  /* =========================
     DIFERENCIAIS
  ========================= */
  diferenciais: [
    "380 unidades",
    "2 torres",
    "Área total do terreno de 4.271,37 m²",
    "2 quartos com varanda",
    "2 quartos com suíte e varanda",
    "Unidades PCD",
    "Lazer equipado",
    "Bicicletário",
    "Coleta seletiva",
    "Célula de segurança para pedestre",
    "Dispositivos economizadores de energia",
    "Dispositivos economizadores de água",
  ],
  /* =========================
     COMODIDADES
  ========================= */
  comodidades: [
    "Espaço Pizza",
    "Funcional",
    "Futmesa",
    "Happy Hour",
    "Churrasqueira",
    "Salão de Festas",
    "Pet Place",
    "Piscina",
    "Playbaby",
    "Playground",
    "Praça das Flores",
    "Praça de Bem-Estar",
  ],

  /* =========================
     GALERIA
  ========================= */
  galeria: [
    implantacao,
    garden,
    salaoFestas,
    salaoPizza,
    varanda,
    suite,
  ],

  /* =========================
     ÁREA DE LAZER
  ========================= */
  lazer: {
    tag: "ÁREA DE LAZER",

    titulo:
      "Lazer para viver todas as fases da vida",

    texto:
      "O Ritmos de Pilares oferece espaços de lazer, convivência, bem-estar e diversão para diferentes momentos e estilos de vida.",

    itens: [
      {
        nome: "Implantação do lazer",
        imagem: resumoLazer,
      },

      {
        nome: "Piscina",
        imagem: piscina,
      },

      {
        nome: "Vista aérea das piscinas",
        imagem: piscinasritmos,
      },
    ],
  },

  /* =========================
     PLANTAS
  ========================= */
  plantas: [
    {
      nome: "2 quartos com varanda",
      imagem: doisqtosvaga,
    },
    {
      nome: "2 quartos com suíte e varanda",
      imagem: doisqtossuitevaga,
    },
    {
      nome: "Garden 2 quartos com suíte e vaga",
      imagem: gardendoisqtossuitevaga,
    },
  ],

  /* =========================
     LOCALIZAÇÃO DETALHADA
  ========================= */
  localizacaoDetalhada: {
    endereco: "",

    pontosProximos: [
      "Estação de trem de Pilares",
      "Largo dos Pilares",
      "Norte Shopping",
    ],

    imagens: [
      entorno,
      vistaAerea,
    ],
  },

  /* =========================
     CONTATO
  ========================= */
  contato: {
    whatsapp: "5521972973535",
  },
};

export default empreendimento;