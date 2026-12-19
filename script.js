let produtos = [
  { id: 1, nome: "Combo 1", categoria: "combos - OFERTA RELÂMPAGO ⚡︎", descricao: "Hambúrguer completo, Coca Cola e Batata frita", preco: 25.00, imagem: "img/HCB.png" },
  { id: 2, nome: "Combo 2", categoria: "combos - OFERTA RELÂMPAGO ⚡︎", descricao: "Cachorro-quente completo, Coca Cola e Batata frita", preco: 23.00, imagem: "img/CQCB.png" },
  { id: 3, nome: "Combo 3", categoria: "combos - OFERTA RELÂMPAGO ⚡︎", descricao: "Hambúrguer completo, Suco e Batata Frita", preco: 23.50, imagem: "img/HSB.png" },
  { id: 4, nome: "Fanta", categoria: "bebidas 𐃯", descricao: "Fanta de Lata", preco: 3.50, imagem: "img/FantaImage.png" },
  { id: 5, nome: "Coca Cola", categoria: "bebidas 𐃯", descricao: "Coca Cola de Lata", preco: 3.50, imagem: "img/CocaCola3.png" },
  { id: 6, nome: "Suco de Laranja", categoria: "bebidas 𐃯", descricao: "Suco Natural de Laranja", preco: 3.00, imagem: "img/SucoImage.png" },
  { id: 7, nome: "Popeyes", categoria: "lanches ♨", descricao: "Frangos empanados e temperados", preco: 10.00, imagem: "img/popeyesImage.png" },
  { id: 8, nome: "Hambúrguer", categoria: "lanches ♨", descricao: "Hambúrguer completo solitário", preco: 8.00, imagem: "img/hamburguerImage.png" },
  { id: 9, nome: "Cachorro Quente", categoria: "lanches ♨", descricao: "Cachorro Quente completo", preco: 6.00, imagem: "img/cachorroQuente.png" },
]

let carrinho = JSON.parse(localStorage.getItem("carrinhoDevLanches")) || [];
let listaProdutos = document.getElementById("listaProdutos");
let contadorCarrinho = document.getElementById("contadorCarrinho");
let buscaProduto = document.getElementById("buscaProduto");
let filtroCategoria = document.getElementById("filtroCategoria");

function salvarCarrinho() {
  localStorage.setItem("carrinhoDevLanches", JSON.stringify(carrinho));
  atualizarContador();
}

function atualizarContador() {
  if (contadorCarrinho) {
    let quantidade = 0;
    carrinho.forEach(function(item) { quantidade += item.quantidade; });
    contadorCarrinho.textContent = quantidade;
  }
}

function mostrarMensagem(texto) {
    let areaAvisos = document.getElementById("areaAvisos");

    if (!areaAvisos) {
        areaAvisos = document.createElement("div");
        areaAvisos.id = "areaAvisos";
        areaAvisos.className = "area-avisos";
        document.body.appendChild(areaAvisos);
    }

    let mensagem = document.createElement("div");

    mensagem.className = "aviso";
    mensagem.textContent = texto;
    areaAvisos.appendChild(mensagem);
    requestAnimationFrame(function() {
        mensagem.classList.add("mostrar");
    });

    setTimeout(function() {
        mensagem.classList.remove("mostrar");
        setTimeout(function() {
            mensagem.remove();
        }, 250);
    }, 2500);
}

function mostrarProdutos(lista) {
  if (!listaProdutos) return;
  listaProdutos.innerHTML = "";
  if (lista.length === 0) {
    listaProdutos.innerHTML = "<p class='sem-produtos'>Nenhum produto encontrado.</p>";
    return;
  }
  lista.forEach(function(produto) {
    listaProdutos.innerHTML += `
      <article class="produto">
        <img src="${produto.imagem}" alt="${produto.nome}">
        <div class="produto-conteudo">
          <span class="produto-categoria">${produto.categoria}</span>
          <h3>${produto.nome}</h3>
          <p>${produto.descricao}</p>
          <div class="produto-rodape">
            <span class="produto-preco">R$ ${produto.preco.toFixed(2).replace(".", ",")}</span>
            <button onclick="adicionarCarrinho(${produto.id})">+ Adicionar</button>
          </div>
        </div>
      </article>`;
  });
}

function adicionarCarrinho(id) {
  let produto = produtos.find(function(item) { return item.id === id; });
  let itemExistente = carrinho.find(function(item) { return item.id === id; });
  if (itemExistente) {
    itemExistente.quantidade++;
  } else {
    carrinho.push({ id: produto.id, nome: produto.nome, preco: produto.preco, quantidade: 1 });
  }
  salvarCarrinho();
  mostrarMensagem(produto.nome + " adicionado ao pedido!");
}

function filtrarProdutos() {
  let texto = buscaProduto ? buscaProduto.value.toLowerCase() : "";
  let categoria = filtroCategoria ? filtroCategoria.value : "todos";
  let filtrados = produtos.filter(function(produto) {
    let combinaNome = produto.nome.toLowerCase().includes(texto);
    let combinaCategoria = categoria === "todos" || produto.categoria === categoria;
    return combinaNome && combinaCategoria;
  });
  mostrarProdutos(filtrados);
}

if (buscaProduto) buscaProduto.addEventListener("input", filtrarProdutos);
if (filtroCategoria) filtroCategoria.addEventListener("change", filtrarProdutos);

let botaoMenu = document.getElementById("botaoMenu");
let menu = document.getElementById("menu");
if (botaoMenu && menu) {
  botaoMenu.addEventListener("click", function() { menu.classList.toggle("aberto"); });
  menu.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() { menu.classList.remove("aberto"); });
  });
}

function carregarTema() {
    let temaSalvo = localStorage.getItem("temaDevLanches");

    if (temaSalvo === null) {
        temaSalvo = "escuro";
        localStorage.setItem("temaDevLanches", "escuro");
    }

    if (temaSalvo === "escuro") {
        document.body.classList.add("escuro");
    }

    atualizarBotaoTema();
}

function atualizarBotaoTema() {
  let botaoTema = document.getElementById("botaoTema");
  if (botaoTema) botaoTema.textContent = document.body.classList.contains("escuro") ? "☀" : "☾";
}
let botaoTema = document.getElementById("botaoTema");
if (botaoTema) {
  botaoTema.addEventListener("click", function() {
    document.body.classList.toggle("escuro");
    localStorage.setItem("temaDevLanches", document.body.classList.contains("escuro") ? "escuro" : "claro");
    atualizarBotaoTema();
  });
}

filtrarProdutos();
atualizarContador();
carregarTema();
