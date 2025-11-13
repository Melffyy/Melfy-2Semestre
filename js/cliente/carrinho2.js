// ------------------------------------------ IMPORTS ------------------------------------------
import { rotasCliente } from '../rotas.js';
import { openModal, adicionarNaSacola } from '../modal.js';

// ------------------------------------------ VERIFICA LOGIN ------------------------------------------
// if (!localStorage.getItem("tokenCliente")) {
//   alert("Faça o login primeiro");
//   window.location.href = "cliente.html";
// }

// ---------- MODAL DE COMPRA ----------
function abrirModalCompra() {
  const modal = document.getElementById('modal-compra-buy');
  modal.style.display = 'flex';
  preencherResumoCompra();
}

function fecharModalCompra() {
  const modal = document.getElementById('modal-compra-buy');
  modal.style.display = 'none';
}

function preencherResumoCompra() {
  const sacola = JSON.parse(localStorage.getItem('Sacola')) || [];
  let subtotal = 0;

  sacola.forEach(item => {
    subtotal += item.valorTotal || 0;
  });

  document.getElementById('subtotal').textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
  window.modalSubtotalBuy = subtotal;
  atualizarFreteCompra();
}

function atualizarFreteCompra() {
  const cep = document.querySelector('.cep').value.trim();
  let frete = 0;

  // Exemplo: CEP válido cobra R$10, senão gratuito
  if (cep.length === 8) {
    frete = 9;
   const valorFreteModal = document.getElementById('total-frete-buy');
    document.getElementById('#valor-frete').textContent = 'R$ 10,00';
    document.getElementById('#taxa-entrega').textContent = 'R$ 10,00';
  } else {
    document.getElementById('valor-frete').textContent = 'R$ 0,00';
    document.getElementById('taxa-entrega').textContent = 'R$ 0,00';
  }

  const total = (window.modalSubtotalBuy || 0) + frete;
  document.getElementById('total').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

function finalizarCompra() {
  const tipoPagamento = document.querySelector('.modal_tipo:not([style*="display: none"])')?.id || 'Nenhum selecionado';
  alert(`Compra finalizada!\nForma de pagamento: ${tipoPagamento.replace('modal_', '')}`);

  localStorage.removeItem('Sacola');
  fecharModalCompra();
}

// --- ABRIR E FECHAR MODAIS DE PAGAMENTO ---
const modalCartao = document.getElementById("modal_cartao");
const modalPix = document.getElementById("modal_pix");
// Começam escondidos
  modalCartao.style.display = "none";
  modalPix.style.display = "none";

document.getElementById('btn_cartao').addEventListener('click', () => {
  document.getElementById('modal_cartao').style.display = 'block';
  document.getElementById('modal_pix').style.display = 'none';
});

document.getElementById('btn_pix').addEventListener('click', () => {
  document.getElementById('modal_pix').style.display = 'flex';
  document.getElementById('modal_cartao').style.display = 'none';
});

// --- FECHAR MODAL AO CLICAR FORA ---
document.getElementById('modal-compra-buy').addEventListener('click', function (event) {
  // Se o clique for no fundo (overlay) e não dentro do modal, fecha
  if (event.target === this) {
    fecharModalCompra();
  }
});


window.removerItem = removerItem;
window.atualizarTotal = atualizarTotal;
window.LojaCheckbox = LojaCheckbox;
window.abrirModalCompra = abrirModalCompra;
window.finalizarCompra = finalizarCompra;
window.fecharModalCompra = fecharModalCompra;
