const NUMERO_WHATSAPP = "5511998492074";

const MARMITAS = [
  { id: 1, nome: "Frango Grelhado Clássico", categoria: "tradicional", emoji: "🍗", preco: 18.0, descricao: "Peito de frango grelhado, arroz branco, feijão e legumes refogados." },
  { id: 2, nome: "Carne Moída com Arroz e Feijão", categoria: "tradicional", emoji: "🍖", preco: 19.0, descricao: "Carne moída temperada, arroz soltinho, feijão carioca e couve refogada." },
  { id: 3, nome: "Bife Acebolado", categoria: "tradicional", emoji: "🥩", preco: 21.0, descricao: "Bife na chapa com bastante cebola, arroz, feijão e batata frita caseira." },
  { id: 4, nome: "Frango à Parmegiana", categoria: "tradicional", emoji: "🧀", preco: 22.0, descricao: "Filé de frango empanado, molho de tomate caseiro, queijo gratinado e arroz." },
  { id: 5, nome: "Feijoada Simples", categoria: "tradicional", emoji: "🍲", preco: 23.0, descricao: "Feijoada leve de fim de semana, arroz branco, couve e laranja." },
  { id: 6, nome: "Frango ao Molho de Tomate", categoria: "tradicional", emoji: "🍅", preco: 18.0, descricao: "Coxa e sobrecoxa desossadas no molho de tomate caseiro com arroz." },
  { id: 7, nome: "Costelinha com Mandioca", categoria: "tradicional", emoji: "🍖", preco: 24.0, descricao: "Costelinha suína assada lentamente com mandioca cozida e arroz." },
  { id: 8, nome: "Escondidinho de Carne Seca", categoria: "tradicional", emoji: "🥔", preco: 22.0, descricao: "Purê de mandioca gratinado com carne seca desfiada e queijo." },
  { id: 9, nome: "Frango Xadrez Caseiro", categoria: "tradicional", emoji: "🍗", preco: 20.0, descricao: "Frango em cubos com pimentão e cebola no molho agridoce, com arroz." },
  { id: 10, nome: "Carne de Panela com Batata", categoria: "tradicional", emoji: "🥘", preco: 22.0, descricao: "Carne cozida lentamente até desmanchar, com batatas e arroz." },
  { id: 11, nome: "Almôndegas ao Molho", categoria: "tradicional", emoji: "🍝", preco: 19.0, descricao: "Almôndegas caseiras no molho de tomate, servidas com arroz e feijão." },
  { id: 12, nome: "Frango Caipira Refogado", categoria: "tradicional", emoji: "🐔", preco: 20.0, descricao: "Frango refogado com temperos frescos, arroz e feijão de casa." },

  { id: 13, nome: "Frango Grelhado Fit", categoria: "fit", emoji: "🥗", preco: 20.0, descricao: "Peito de frango grelhado, batata-doce e brócolis no vapor." },
  { id: 14, nome: "Patinho Fit com Quinoa", categoria: "fit", emoji: "🌾", preco: 23.0, descricao: "Patinho moído magro, quinoa e legumes salteados." },
  { id: 15, nome: "Salmão Fit com Legumes", categoria: "fit", emoji: "🐟", preco: 28.0, descricao: "Filé de salmão grelhado com mix de legumes no vapor." },
  { id: 16, nome: "Frango com Batata-Doce e Ovo", categoria: "fit", emoji: "🍳", preco: 21.0, descricao: "Peito de frango desfiado, batata-doce e ovo cozido." },
  { id: 17, nome: "Omelete Fit de Claras", categoria: "fit", emoji: "🥚", preco: 18.0, descricao: "Omelete de claras com espinafre e tomate, acompanha arroz integral." },
  { id: 18, nome: "Peixe Grelhado com Arroz Integral", categoria: "fit", emoji: "🍚", preco: 24.0, descricao: "Filé de peixe branco grelhado, arroz integral e abobrinha." },
  { id: 19, nome: "Carne Magra com Purê de Mandioquinha", categoria: "fit", emoji: "🥕", preco: 22.0, descricao: "Carne magra grelhada com purê leve de mandioquinha e vagem." },
  { id: 20, nome: "Frango ao Curry Fit", categoria: "fit", emoji: "🍛", preco: 21.0, descricao: "Frango em cubos ao curry leve, com arroz integral e legumes." },
  { id: 21, nome: "Bowl de Proteína e Batata-Doce", categoria: "fit", emoji: "🥣", preco: 22.0, descricao: "Frango desfiado, batata-doce assada, brócolis e ovo." },
  { id: 22, nome: "Almôndegas Fit ao Forno", categoria: "fit", emoji: "🍖", preco: 21.0, descricao: "Almôndegas assadas (sem fritura) com purê de abóbora." },

  { id: 23, nome: "Grão-de-Bico com Legumes", categoria: "vegetariana", emoji: "🌱", preco: 18.0, descricao: "Grão-de-bico refogado com legumes da estação e arroz." },
  { id: 24, nome: "Lentilha com Arroz e Couve", categoria: "vegetariana", emoji: "🫘", preco: 17.0, descricao: "Lentilha temperada, arroz branco e couve refogada." },
  { id: 25, nome: "Berinjela à Parmegiana", categoria: "vegetariana", emoji: "🍆", preco: 20.0, descricao: "Berinjela empanada, molho de tomate caseiro e queijo gratinado." },
  { id: 26, nome: "Quibebe de Abóbora com Arroz", categoria: "vegetariana", emoji: "🎃", preco: 17.0, descricao: "Abóbora refogada com temperos, servida com arroz soltinho." },
  { id: 27, nome: "Legumes Grelhados com Quinoa", categoria: "vegetariana", emoji: "🥦", preco: 19.0, descricao: "Mix de legumes grelhados com quinoa temperada." },
  { id: 28, nome: "Feijão Tropeiro Vegetariano", categoria: "vegetariana", emoji: "🍚", preco: 18.0, descricao: "Feijão tropeiro sem carne, com couve, ovo e farinha torrada." },
  { id: 29, nome: "Torta de Legumes Caseira", categoria: "vegetariana", emoji: "🥧", preco: 19.0, descricao: "Fatia generosa de torta de legumes com salada fresca." },
  { id: 30, nome: "Risoto de Cogumelos", categoria: "vegetariana", emoji: "🍄", preco: 21.0, descricao: "Risoto cremoso de cogumelos com um toque de ervas frescas." },
  { id: 31, nome: "Panqueca de Espinafre com Molho", categoria: "vegetariana", emoji: "🥬", preco: 18.0, descricao: "Panqueca recheada de ricota e espinafre, com molho de tomate." },

  { id: 32, nome: "Strogonoff de Frango", categoria: "especial", emoji: "🍛", preco: 22.0, descricao: "Strogonoff cremoso de frango, arroz branco e batata palha." },
  { id: 33, nome: "Strogonoff de Carne", categoria: "especial", emoji: "🍖", preco: 24.0, descricao: "Strogonoff cremoso de carne, arroz branco e batata palha." },
  { id: 34, nome: "Baião de Dois com Carne Seca", categoria: "especial", emoji: "🌽", preco: 23.0, descricao: "Arroz com feijão-de-corda, carne seca e queijo coalho." },
  { id: 35, nome: "Moqueca de Peixe", categoria: "especial", emoji: "🐠", preco: 27.0, descricao: "Moqueca leve de peixe com leite de coco, servida com arroz e pirão." },
  { id: 36, nome: "Costela na Panela de Pressão", categoria: "especial", emoji: "🍖", preco: 26.0, descricao: "Costela bem macia, arroz branco e farofa caseira." },
  { id: 37, nome: "Frango com Quiabo", categoria: "especial", emoji: "🥘", preco: 21.0, descricao: "Frango caipira com quiabo refogado, arroz e angu." },
  { id: 38, nome: "Peixe à Delícia", categoria: "especial", emoji: "🐟", preco: 25.0, descricao: "Filé de peixe ao molho cremoso de camarão, com arroz branco." },
  { id: 39, nome: "Dobradinha da Vovó", categoria: "especial", emoji: "🍲", preco: 23.0, descricao: "Receita tradicional de dobradinha, feita como antigamente." },
  { id: 40, nome: "Marmita do Dia (Surpresa da Ana)", categoria: "especial", emoji: "⭐", preco: 20.0, descricao: "Prato especial que muda toda semana, direto da cozinha da Ana Paula." }
];

let pedido = {};

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

const NOME_CATEGORIA = {
  tradicional: "Tradicional",
  fit: "Fit",
  vegetariana: "Vegetariana",
  especial: "Especial"
};

const gradeMarmitas = document.getElementById("grade-marmitas");

function criarCardMarmita(marmita, indice) {
  const card = document.createElement("article");
  card.className = "marmita-card";
  card.style.setProperty("--indice", indice);
  card.dataset.categoria = marmita.categoria;
  card.dataset.id = marmita.id;

  card.innerHTML = `
    <div class="marmita-card__topo">
      <span class="marmita-card__emoji" aria-hidden="true">${marmita.emoji}</span>
      <span class="marmita-card__categoria marmita-card__categoria--${marmita.categoria}">
        ${NOME_CATEGORIA[marmita.categoria]}
      </span>
    </div>
    <h3 class="marmita-card__nome">${marmita.nome}</h3>
    <p class="marmita-card__descricao">${marmita.descricao}</p>
    <div class="marmita-card__rodape">
      <span class="marmita-card__preco">${formatarPreco(marmita.preco)}</span>
      <button class="marmita-card__botao" data-id="${marmita.id}">
        <span aria-hidden="true">+</span> Adicionar
      </button>
    </div>
  `;

  return card;
}

function renderizarCardapio() {
  gradeMarmitas.innerHTML = "";
  MARMITAS.forEach((marmita, indice) => {
    gradeMarmitas.appendChild(criarCardMarmita(marmita, indice));
  });
}

const filtros = document.querySelectorAll(".filtro");

filtros.forEach((botao) => {
  botao.addEventListener("click", () => {
    filtros.forEach((b) => {
      b.classList.remove("filtro--ativo");
      b.setAttribute("aria-selected", "false");
    });
    botao.classList.add("filtro--ativo");
    botao.setAttribute("aria-selected", "true");

    const categoriaEscolhida = botao.dataset.filtro;
    const cards = document.querySelectorAll(".marmita-card");

    cards.forEach((card) => {
      const combina = categoriaEscolhida === "todas" || card.dataset.categoria === categoriaEscolhida;
      card.style.display = combina ? "flex" : "none";
    });
  });
});

const listaPedido = document.getElementById("lista-pedido");
const mensagemVazio = document.getElementById("mensagem-vazio");
const valorTotalEl = document.getElementById("valor-total");
const contadorItensEl = document.getElementById("contador-itens");
const contadorTopoEl = document.getElementById("contador-topo");

function buscarMarmitaPorId(id) {
  return MARMITAS.find((m) => m.id === Number(id));
}

function adicionarAoPedido(id) {
  pedido[id] = (pedido[id] || 0) + 1;
  atualizarInterfaceDoPedido();
}

function removerUmDoPedido(id) {
  if (!pedido[id]) return;
  pedido[id] -= 1;
  if (pedido[id] <= 0) delete pedido[id];
  atualizarInterfaceDoPedido();
}

function removerItemInteiro(id) {
  delete pedido[id];
  atualizarInterfaceDoPedido();
}

function calcularTotalItens() {
  return Object.values(pedido).reduce((soma, qtd) => soma + qtd, 0);
}

function calcularValorTotal() {
  return Object.entries(pedido).reduce((soma, [id, qtd]) => {
    const marmita = buscarMarmitaPorId(id);
    return soma + (marmita ? marmita.preco * qtd : 0);
  }, 0);
}

function renderizarListaPedido() {
  listaPedido.innerHTML = "";
  const idsNoPedido = Object.keys(pedido);

  mensagemVazio.classList.toggle("esta-visivel", idsNoPedido.length === 0);

  idsNoPedido.forEach((id) => {
    const marmita = buscarMarmitaPorId(id);
    if (!marmita) return;
    const quantidade = pedido[id];

    const li = document.createElement("li");
    li.className = "item-pedido";
    li.innerHTML = `
      <div class="item-pedido__info">
        <span class="item-pedido__nome">${marmita.emoji} ${marmita.nome}</span>
        <span class="item-pedido__preco-unit">${formatarPreco(marmita.preco)} cada</span>
      </div>
      <div class="item-pedido__controles">
        <button class="item-pedido__qtd-btn" data-acao="diminuir" data-id="${id}" aria-label="Diminuir quantidade">−</button>
        <span class="item-pedido__qtd">${quantidade}</span>
        <button class="item-pedido__qtd-btn" data-acao="aumentar" data-id="${id}" aria-label="Aumentar quantidade">+</button>
        <button class="item-pedido__remover" data-acao="remover" data-id="${id}">remover</button>
      </div>
    `;
    listaPedido.appendChild(li);
  });
}

function atualizarInterfaceDoPedido() {
  renderizarListaPedido();

  const totalItens = calcularTotalItens();
  const totalValor = calcularValorTotal();

  contadorItensEl.textContent = totalItens;
  contadorTopoEl.textContent = totalItens;
  valorTotalEl.textContent = formatarPreco(totalValor);

  [contadorItensEl, contadorTopoEl].forEach((el) => {
    el.style.transform = "scale(1.25)";
    setTimeout(() => (el.style.transform = "scale(1)"), 180);
  });
}

gradeMarmitas.addEventListener("click", (evento) => {
  const botao = evento.target.closest(".marmita-card__botao");
  if (!botao) return;

  const id = botao.dataset.id;
  adicionarAoPedido(id);

  const card = botao.closest(".marmita-card");
  card.classList.add("acabou-de-adicionar");
  setTimeout(() => card.classList.remove("acabou-de-adicionar"), 320);

  botao.classList.add("esta-adicionado");
  const textoOriginal = botao.innerHTML;
  botao.innerHTML = `<span aria-hidden="true">✓</span> Adicionado`;
  setTimeout(() => {
    botao.innerHTML = textoOriginal;
    botao.classList.remove("esta-adicionado");
  }, 900);

  if (calcularTotalItens() === 1) abrirCaderninho();
});

listaPedido.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-acao]");
  if (!botao) return;

  const { acao, id } = botao.dataset;
  if (acao === "aumentar") adicionarAoPedido(id);
  if (acao === "diminuir") removerUmDoPedido(id);
  if (acao === "remover") removerItemInteiro(id);
});

const caderninho = document.getElementById("caderninho");
const btnToggleCaderninho = document.getElementById("btn-toggle-caderninho");
const btnAbrirCarrinhoTopo = document.getElementById("btn-abrir-carrinho");

function abrirCaderninho() {
  caderninho.classList.add("esta-aberto");
  btnToggleCaderninho.setAttribute("aria-expanded", "true");
}

function fecharCaderninho() {
  caderninho.classList.remove("esta-aberto");
  btnToggleCaderninho.setAttribute("aria-expanded", "false");
}

function alternarCaderninho() {
  caderninho.classList.contains("esta-aberto") ? fecharCaderninho() : abrirCaderninho();
}

btnToggleCaderninho.addEventListener("click", alternarCaderninho);
btnAbrirCarrinhoTopo.addEventListener("click", abrirCaderninho);

function montarMensagemWhatsApp() {
  const idsNoPedido = Object.keys(pedido);

  let mensagem = "🍱 *NOVO PEDIDO - MARMITAS DA ANA PAULA*\n";
  mensagem += "----------------------------------------\n\n";
  mensagem += "*ITENS DO PEDIDO:*\n";

  idsNoPedido.forEach((id) => {
    const marmita = buscarMarmitaPorId(id);
    const quantidade = pedido[id];
    const subtotal = marmita.preco * quantidade;
    mensagem += `• ${quantidade}x ${marmita.emoji} *${marmita.nome}*\n  Subtotal: ${formatarPreco(subtotal)}\n`;
  });

  mensagem += "\n----------------------------------------\n";
  mensagem += `💰 *VALOR TOTAL DOS PRATOS:* ${formatarPreco(calcularValorTotal())}\n`;
  mensagem += "----------------------------------------\n\n";

  mensagem += "📋 *DADOS PARA ENTREGA:*\n";
  mensagem += "• *Nome:* \n";
  mensagem += "• *Forma de Entrega:* ( ) Retirada  ( ) Entrega\n";
  mensagem += "• *Endereço/Referência:* \n";
  mensagem += "• *Forma de Pagamento:* ( ) PIX  ( ) Cartão  ( ) Dinheiro\n\n";

  mensagem += "Aguardando confirmação do pedido e taxa de entrega! 😊";

  return mensagem;
}

/* -------------------------------------------------------
   ENVIO PARA O WHATSAPP COM ANTI-BLOQUEIO DE POP-UP
   ------------------------------------------------------- */

const btnEnviarWhats = document.getElementById("btn-enviar-whats");

btnEnviarWhats.addEventListener("click", () => {
  if (calcularTotalItens() === 0) {
    alert("Seu caderninho está vazio! Adicione ao menos uma marmita antes de enviar. 🍱");
    return;
  }

  const mensagem = montarMensagemWhatsApp();
  const mensagemCodificada = encodeURIComponent(mensagem);
  const numero = NUMERO_WHATSAPP || "5511998492074";

  const urlWhatsApp = `https://api.whatsapp.com/send?phone=${numero}&text=${mensagemCodificada}`;

  const novaAba = window.open(urlWhatsApp, "_blank");
  
  if (!novaAba || novaAba.closed || typeof novaAba.closed === "undefined") {
    window.location.href = urlWhatsApp;
  }
});

document.addEventListener("DOMContentLoaded", () => {
  renderizarCardapio();
  atualizarInterfaceDoPedido();
});