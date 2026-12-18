let carrinho = JSON.parse(localStorage.getItem("carrinhoDevLanches")) || [];
let areaCarrinho = document.getElementById("areaCarrinho");
let resumoPedido = document.getElementById("resumoPedido");
let botaoFinalizar = document.getElementById("botaoFinalizar");

function carregarTema() {
    let temaSalvo = localStorage.getItem("temaDevLanches");

    if (temaSalvo === null) {
        temaSalvo = "escuro";
        localStorage.setItem("temaDevLanches", "escuro");
    }

    if (temaSalvo === "escuro") {
        document.body.classList.add("escuro");
    }
}

carregarTema();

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
    mensagem.textContent = "✓ " + texto;

    areaAvisos.appendChild(mensagem);

    setTimeout(function() {
        mensagem.classList.add("mostrar");
    }, 10);

    setTimeout(function() {
        mensagem.classList.remove("mostrar");

        setTimeout(function() {
            mensagem.remove();
        }, 300);
    }, 2500);
}

function salvarCarrinho() {
  localStorage.setItem("carrinhoDevLanches", JSON.stringify(carrinho));
  mostrarCarrinho();
}

function mostrarCarrinho() {
  areaCarrinho.innerHTML = "";
  if (carrinho.length === 0) {
    areaCarrinho.innerHTML = "<div class='carrinho-vazio'><h2>Seu carrinho está vazio.</h2><p>Que tal escolher alguma coisa gostosa?</p><a href='index.html#cardapio'>Explorar o cardápio →</a></div>";
    resumoPedido.innerHTML = "";
    botaoFinalizar.disabled = true;
    botaoFinalizar.style.opacity = ".5";
    return;
  }

  let subtotal = 0;
  carrinho.forEach(function(item, index) {
    let totalItem = item.preco * item.quantidade;
    subtotal += totalItem;
    areaCarrinho.innerHTML += `
      <div class="item-carrinho">
        <div><h3>${item.nome}</h3><p>R$ ${item.preco.toFixed(2).replace(".", ",")} cada</p></div>
        <div class="controles-qtd">
          <button onclick="alterarQuantidade(${index}, -1)" aria-label="Diminuir quantidade">−</button>
          <strong>${item.quantidade}</strong>
          <button onclick="alterarQuantidade(${index}, 1)" aria-label="Aumentar quantidade">+</button>
          <button class="remover" onclick="removerItem(${index})">Remover</button>
        </div>
        <div class="item-preco">R$ ${totalItem.toFixed(2).replace(".", ",")}</div>
      </div>`;
  });

  resumoPedido.innerHTML = `<div class="resumo"><span>Subtotal</span><strong>R$ ${subtotal.toFixed(2).replace(".", ",")}</strong></div><div class="resumo"><span>Total</span><strong>R$ ${subtotal.toFixed(2).replace(".", ",")}</strong></div>`;
  botaoFinalizar.disabled = false;
  botaoFinalizar.style.opacity = "1";
}

function alterarQuantidade(index, valor) {
  carrinho[index].quantidade += valor;
  if (carrinho[index].quantidade <= 0) carrinho.splice(index, 1);
  salvarCarrinho();
}

function removerItem(index) {
    let nome = carrinho[index].nome;
    carrinho.splice(index, 1);
    salvarCarrinho();
    mostrarMensagem(nome + " removido do pedido!");
}

function finalizarPedido() {
  if (carrinho.length === 0) return;
  let mensagem = "Olá, DevLanches! Gostaria de fazer o seguinte pedido:%0A%0A";
  let total = 0;
  carrinho.forEach(function(item) {
    mensagem += item.quantidade + "x " + item.nome + " - R$ " + (item.preco * item.quantidade).toFixed(2).replace(".", ",") + "%0A";
    total += item.preco * item.quantidade;
  });
  mensagem += "%0ATotal: R$ " + total.toFixed(2).replace(".", ",");
  let telefone = "558340028922";
  window.open("https://wa.me/" + telefone + "?text=" + mensagem, "_blank");
}

botaoFinalizar.addEventListener("click", finalizarPedido);
mostrarCarrinho();