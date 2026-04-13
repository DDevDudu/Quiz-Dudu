var titulo = document.querySelector('h1')
var instrucoes = document.getElementById('instrucoes')
var aviso = document.getElementById('aviso')

var respostaEsta = ''
var pontos = 0;
placar = 0;

var numQuestao = document.getElementById('numQuestao')
var pergunta = document.getElementById('pergunta')

var a = document.getElementById('a')
var b = document.getElementById('b')
var c = document.getElementById('c')

var divquestoes = document.querySelector('.questoes')

var alternativas = document.getElementById('alternativas')

const questao = {
    numQuestao: 0,
    pergunta: "Pergunta",
    alternativaA: "Alternativa A",
    alternativaB: "Alternativa B",
    alternativaC: "Alternativa C",
    correta: "0",
}

const questao1 = {
    numQuestao: 1,
    pergunta: "Qual é minha comida favorita?",
    alternativaA: "Inhoque",
    alternativaB: "Pizza",
    alternativaC: "Pão Italiano",
    correta: "Inhoque",
}

const questao2 = {
    numQuestao: 2,
    pergunta: "Qual é a cor favorita?",
    alternativaA: "Azul Marinho",
    alternativaB: "Preto",
    alternativaC: "Branco",
    correta: "Preto",
}

const questao3 = {
    numQuestao: 3,
    pergunta: "Qual é o meu time do coração?",
    alternativaA: "Bahia",
    alternativaB: "Vítoria",
    alternativaC: "Não tenho time de consideração mas gosto do vítoria",
    correta: "Não tenho time de consideração mas gosto do vítoria",
}

const questao4 = {
    numQuestao: 4,
    pergunta: "Qual é o meu animal favorito?",
    alternativaA: "Cachorro",
    alternativaB: "Gato",
    alternativaC: "Lontra",
    correta: "Cachorro",
}

const questao5 = {
    numQuestao: 5,
    pergunta: "Qual é o meu estilo musical favorito?",
    alternativaA: "Reggae",
    alternativaB: "funk",
    alternativaC: "eletrofunk",
    correta: "funk",
}

const questoes = [questao, questao1, questao2, questao3, questao4, questao5]

var numero = document.getElementById('numero')
var total = document.getElementById('total')

numero.textContent = questao1.numQuestao

var totalDeQuestoes = (questoes.length)-1
console.log("Total de " + totalDeQuestoes + " Perguntas.");
total.textContent = totalDeQuestoes

numQuestao.textContent = questao1.numQuestao
pergunta.textContent = questao1.pergunta
a.textContent = questao1.alternativaA
b.textContent = questao1.alternativaB
c.textContent = questao1.alternativaC

a.setAttribute("value", "1A")
b.setAttribute("value", "1B")
c.setAttribute("value", "1C")

function proximaQuestao(nQuestao){
    numero.textContent = nQuestao
    numQuestao.textContent = questoes[nQuestao].numQuestao
    pergunta.textContent = questoes[nQuestao].pergunta
    a.textContent = questoes[nQuestao].alternativaA
    b.textContent = questoes[nQuestao].alternativaB
    c.textContent = questoes[nQuestao].alternativaC

    a.setAttribute("value", nQuestao + "A")
    b.setAttribute("value", nQuestao + "B")
    c.setAttribute("value", nQuestao + "C")
}

function bloquearAlternativas(){
    a.classList.add("bloqueado")
    b.classList.add("bloqueado")
    c.classList.add("bloqueado")
}

function desbloquearAlternativas(){
    a.classList.remove("bloqueado")
    b.classList.remove("bloqueado")
    c.classList.remove("bloqueado")
}

function verificarSeAcertou(nQuestao, resposta){

    var numeroDaQuestao = nQuestao.value
    console.log("Questão" + numeroDaQuestao)

    var respostaEscolhida = resposta.textContent
    console.log("Resposta escolhida " + respostaEscolhida)

    var certa = questoes[numeroDaQuestao].correta
    console.log("Resposta certa " + certa)

    if(respostaEscolhida == certa){
        console.log("Acertou")
        pontos += 10;
    }else{
        console.log("Errou")
        respostaEsta.textContent = "Errada!"
    }

    placar = pontos
    instrucoes.textContent = "Pontos" + placar
    bloquearAlternativas()

    setTimeout(function(){
        proxima = Number(numero.textContent) + 1
        if(proxima > totalDeQuestoes){
            console.log("Fim de Jogo")
            fimDeJogo()
        }else{
            proximaQuestao(proxima)
            desbloquearAlternativas()
        }
    }, 250)
}

function fimDeJogo(){
    instrucoes.textContent = "Fim de Jogo!"
    numQuestao.textContent = ""

    var pont = ""
    pontos == 0 ? pont = "ponto" : pont = "pontos"

    pergunta.textContent = "Você fez " + pontos + " " + pont

    aviso.textContent = "Você conseguiu " + pontos + " " + pont
    aviso.classList.add("caixa-ok")
    aviso.classList.add("aparecer")

    a.textContent = ""
    b.textContent = ""
    c.textContent = ""

    a.setAttribute("value", "0")
    b.setAttribute("value", "0")
    c.setAttribute("value", "0")

    var corpo = document.querySelector(".corpo")
    corpo.classList.add("oculto")

    divquestoes.classList.add("oculto")

    setTimeout(function(){
        location.reload();
    }, 5000)
}
