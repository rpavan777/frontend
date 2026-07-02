let personagensVisiveis = false;

function adaptarImagem(nome) {

    const imagens = {
        "Frieren": "imagens/frieren personagem1.jpg",
        "Fern": "imagens/fern personagem2.jpg",
        "Stark": "imagens/stark personagem1.jpg",
        "Himmel": "imagens/Himmel personagem.jpg",
        "Heiter": "imagens/heiter personagem.jpg",
        "Eisen": "imagens/Eisen personagem.jpg",
        "Aura": "imagens/Aura personagem.jpg",
        "Serie": "imagens/serie personagem.jpg"
    };

    return imagens[nome] || "imagens/personagem.png";
}

function criarCardPersonagem(personagem) {

    const imagem = adaptarImagem(personagem.nome);

    return `
        <div class="card">

            <img class="foto" src="${imagem}" alt="${personagem.nome}">

            <h3>${personagem.nome}</h3>

            <p><strong>Classe:</strong> ${personagem.classe}</p>

            <p><strong>Raça:</strong> ${personagem.raça}</p>

            <p><strong>Idade:</strong> ${personagem.idade}</p>

            <p><strong>Especialidade:</strong> ${personagem.magia}</p>

            <p>${personagem.descricao}</p>

        </div>
    `;
}

function ocultarPersonagens(area, botao) {

    area.innerHTML = "";
    personagensVisiveis = false;
    botao.textContent = "Mostrar Personagens";
}

function mostrarPersonagens(area, botao, personagens) {

    area.innerHTML = personagens
        .map(personagem => criarCardPersonagem(personagem))
        .join("");

    personagensVisiveis = true;
    botao.textContent = "Ocultar Personagens";
}

function carregarPersonagens() {

    const area = document.getElementById("personagens");
    const botao = document.getElementById("btnPersonagens");

    if (personagensVisiveis) {
        ocultarPersonagens(area, botao);
        return;
    }

    fetch("http://localhost:8080/personagens")
        .then(response => response.json())
        .then(personagens => {
            mostrarPersonagens(area, botao, personagens);
        })
        .catch(error => {
            console.error("Erro ao carregar personagens:", error);
            alert("Não foi possível carregar os personagens. Verifique se o back-end está ligado.");
        });
}

fetch("http://localhost:8080/personagens")
.then(response => response.json())
.then(personagens => {

    mostrarPersonagens(area, botao, personagens);

});