let produtos = [];

const form = document.getElementById("form-produto");
const listaProdutos = document.getElementById("lista-produtos");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  let nome = document.getElementById("nome").value;
  let preco = Number(document.getElementById("preco").value);

  if (nome === "" || isNaN(preco) || preco <= 0) {
    alert("Preencha o nome e um preço válido.");
    return;
  }

  let produto = {
    nome: nome,
    preco: preco
  };

  produtos.push(produto);

  document.getElementById("nome").value = "";
  document.getElementById("preco").value = "";

  mostrarProdutos();
});

function mostrarProdutos() {
  listaProdutos.innerHTML = "";

  for (let i = 0; i < produtos.length; i++) {
    let item = document.createElement("li");

    item.innerHTML = `
      <span>${produtos[i].nome} - R$ ${produtos[i].preco.toFixed(2)}</span>
      <button class="remover" onclick="removerProduto(${i})">Remover</button>
    `;

    listaProdutos.appendChild(item);
  }
}

function removerProduto(indice) {
  produtos.splice(indice, 1);
  mostrarProdutos();
}