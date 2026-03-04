let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
const listaCarrinho = document.getElementById("lista-carrinho");
const totalElemento = document.getElementById("total");
const botoes = document.querySelectorAll("#card button");
const botaoLimpar = document.getElementById("limpar");

const produtos = {
    calca: { nome: "Calça", preco: 150 },
    camisa: { nome: "Camisa", preco: 50 },
    meias: { nome: "Meias", preco: 20 },
    cueca: { nome: "Cuecas", preco: 40 },
    tenis: { nome: "Tênis", preco: 200 }
};

// Atualiza carrinho na tela
function atualizarCarrinho() {
    listaCarrinho.innerHTML = "";
    let total = 0;

    carrinho.forEach((item, index) => {
        total += item.preco;

        const li = document.createElement("li");
        li.innerHTML = `
            ${item.nome} - R$ ${item.preco.toFixed(2)}
            <button onclick="removerItem(${index})">❌</button>
        `;
        listaCarrinho.appendChild(li);
    });

    totalElemento.textContent = `R$ ${total.toFixed(2)}`;
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

// Adicionar item
botoes.forEach(botao => {
    botao.addEventListener("click", () => {
        const id = botao.parentElement.id;
        carrinho.push(produtos[id]);
        atualizarCarrinho();
    });
});

// Remover item
function removerItem(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

// Limpar carrinho
botaoLimpar.addEventListener("click", () => {
    carrinho = [];
    atualizarCarrinho();
});

atualizarCarrinho();