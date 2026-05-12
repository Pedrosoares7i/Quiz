const url = "script.json";
let perguntas = []
let indiceAtual = 0;
let acertos = 0;

fetch(url)
    .then(res => res.json())
    .then(data => {
        perguntas = data;
        mostrarPergunta();
    });

function mostrarPergunta () {
    const p = perguntas[indiceAtual];
    document.getElementById("pergunta").textContent = p.pergunta;

    const opcoesDiv = document.getElementById("opcoes");
    opcoesDiv.innerHTML = "";

    p.alternativas.forEach((opcao, i) => {
    const btn = document.createElement("button");
    btn.textContent = opcao;
    btn.className = "opcao";
    btn.onclick = () => verificarResposta(i);
    opcoesDiv.appendChild(btn);
});

document.getElementById("btnProximo").style.display = "none";
document.getElementById("resultado").textContent = "";
}

function verificarResposta(indice) {
    const p = perguntas[indiceAtual];
    const resultado = document.getElementById("resultado");

    if (indice === p.correta) {
        resultado.textContent = "✅ Resposta correta!";
        acertos++;
    } else {
        resultado.textContent = `❌ Errado! Resposta correta: ${p.alternativas[p.correta]}`;
    }

    document.querySelectorAll(".opcao").forEach(btn => btn.disabled = true);
    document.getElementById("btnProximo").style.display = "inline-block";
}

function proximaPergunta() {
    indiceAtual++;

    if (indiceAtual < perguntas.length) {
        mostrarPergunta();
    } else {
        document.getElementById("quizContainer").innerHTML =
            `<h2>Você acertou ${acertos} de ${perguntas.length} perguntas!</h2>`;
    }
}


