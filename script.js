// Adiciona uma verificação para garantir que o script só rode uma vez.
let CardContainer = document.querySelector(".card-container");
let dados = [];
let caixaBusca; // Apenas declaramos a variável aqui

// A função `iniciarBusca` agora é chamada assim que o script carrega.
iniciarBusca();

async function iniciarBusca(){
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    // Agora que os dados carregaram, podemos configurar a busca
    caixaBusca = document.querySelector("#caixa-busca");
    // Adiciona um "ouvinte" de eventos que chama a função de busca a cada tecla digitada.
    caixaBusca.addEventListener("keyup", buscar);
    // Remove a renderização inicial para começar com a tela limpa.
    // renderizarCards(dados); 
}

function buscar() {
    const termoBusca = caixaBusca.value.toLowerCase().trim();

    // Se o campo de busca estiver vazio, limpa a tela.
    if (termoBusca === "") {
        renderizarCards([]);
        return;
    }

    // Filtra o array 'dados' com base no nome, descrição ou ano do time.
    const dadosFiltrados = dados.filter(dado => {
        const anoString = String(dado.ano); // Converte o ano para string para a busca
        return dado.nome.toLowerCase().includes(termoBusca) ||
               dado.descricao.toLowerCase().includes(termoBusca) ||
               anoString.includes(termoBusca);
    });

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados){
    // Limpa o container antes de adicionar os novos cards.
    CardContainer.innerHTML = "";
    const mainElement = document.querySelector('main');

    // Adiciona ou remove a classe com base na existência de resultados
    if (dados.length > 0) {
        mainElement.classList.add('has-results');
    } else {
        mainElement.classList.remove('has-results');
    }

    for (let dado of dados){
        let article = document.createElement("article");
        article.classList.add("card");
        // Nova estrutura com divisão para emblema e informações
        article.innerHTML = `
            <div class="card-emblema">
                <img src="${dado.emblema}" alt="Emblema do ${dado.nome}">
            </div>
            <div class="card-info">
                <h2>${dado.nome}</h2>
                <p><strong>Ano de fundação:</strong> ${dado.ano}</p>
                <p>${dado.descricao}</p>
                <a href="${dado.link}" target="_blank">Site oficial do Clube</a>
            </div>`;
        CardContainer.appendChild(article);
    }
}