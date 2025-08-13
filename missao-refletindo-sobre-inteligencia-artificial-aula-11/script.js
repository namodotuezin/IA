const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Você acaba de descobrir uma nova ferramenta de inteligência artificial capaz de resumir textos longos e responder perguntas sobre qualquer tema. Como você reagiria a isso?",
        alternativas: [
            {
                texto: "Eu ficaria surpreso e curioso para explorar como ela funciona.",
                afirmacao: "Ficou empolgado com as possibilidades dessa ferramenta, pensando em como ela poderia otimizar seu tempo de estudo."
            },
            {
                texto: "Isso parece bom, mas também um pouco perigoso.",
                afirmacao: "Você ficou com receio de que a dependência de IA pudesse prejudicar suas habilidades de aprendizado."
            }
        ]
    },
    {
        enunciado: "Durante uma aula de tecnologia, seu professor explica como a IA está transformando a forma como trabalhamos e estudamos. Como você reagiria a isso?",
        alternativas: [
            {
                texto: "Eu ficaria animado para aprender mais sobre como integrar IA no meu aprendizado.",
                afirmacao: "Seu interesse por inovação tecnológica aumentou, e você ficou curioso sobre como poderia usar IA para melhorar seus estudos."
            },
            {
                texto: "Isso parece interessante, mas eu me preocupava com os impactos negativos na sociedade.",
                afirmacao: "Você começou a pensar nas implicações sociais e na necessidade de um uso mais responsável da tecnologia."
            }
        ]
    },
    {
        enunciado: "Após uma pesquisa sobre IA, seu professor pede para você refletir sobre o impacto da tecnologia no futuro do trabalho. Qual seria sua reflexão?",
        alternativas: [
            {
                texto: "A IA pode melhorar muitas áreas, criando novos tipos de empregos que nem imaginamos ainda.",
                afirmacao: "Você acredita que a IA pode impulsionar a inovação e que novas oportunidades profissionais irão surgir."
            },
            {
                texto: "A IA pode substituir muitos empregos, e isso pode afetar a vida de muitas pessoas.",
                afirmacao: "Você se preocupa com o impacto da automação no emprego e busca maneiras de proteger a força de trabalho."
            }
        ]
    },
    {
        enunciado:  "Seu professor pede para que você desenhe um futuro com IA. O que você faria?",
        alternativas: [
            {
                texto: "Desenho um futuro em que as pessoas e máquinas trabalham juntas de forma harmônica.",
                afirmacao: "Você imaginou um futuro onde a IA complementa as habilidades humanas, sem substituir completamente os seres humanos."
            },
            {
                texto: "Desenho um cenário onde a IA ultrapassa os limites da criatividade humana.",
                afirmacao:  "Você visualizou um futuro em que as máquinas têm papéis autônomos, desafiando os limites da criação humana."
            }
        ]
    },
    {
        enunciado: "Ao se deparar com uma situação em que seu grupo de trabalho utiliza IA para concluir rapidamente uma tarefa, como você reagiria?",
        alternativas: [
            {
                texto: "Eu ficaria tranquilo, afinal, a IA pode ser uma ótima ferramenta para facilitar o trabalho.",
                afirmacao: "Você percebeu que a IA pode ser útil para acelerar processos, mas se preocupou com a falta de personalização do conteúdo."
            },
            {
                texto: "Preferiria revisar o trabalho e garantir que tudo estivesse no meu próprio estilo.",
                afirmacao: "Você acredita que, embora a IA seja útil, é importante adicionar seu toque pessoal e garantir que o conteúdo reflita suas ideias."
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Em 2049...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
