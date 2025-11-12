import { rotasConfeiteira } from '../rotas.js';

document.addEventListener("DOMContentLoaded", function () {
  let produtos = JSON.parse(localStorage.getItem('Produtos')) || [];
  let lojas = JSON.parse(localStorage.getItem('Lojas')) || [];
  const idLojaAtual = parseInt(localStorage.getItem('idLojaAtual'));

  if (produtos.length > 0) {
    const cardsWrapper = document.querySelector('.cards-wrapper');
    const produtosDaLojaLogada = produtos.filter(produto => parseInt(produto.idLoja) === idLojaAtual);

    if (produtosDaLojaLogada.length > 0) {
      produtosDaLojaLogada.forEach(produto => {
        const card = document.createElement('div');
        card.classList.add('card');

card.innerHTML = `
  <div class="border-card">
    <button class="menu-btn">⋮</button>
    <div class="menu">
      <ul>
        <li class="editar-produto">Editar Produto</li>
        <li class="excluir-produto">Excluir Produto</li>
      </ul>
    </div>
    <img src="${produto.foto}" alt="Imagem do Produto" class="imagem-produto">
    <div class="descricao">
      <h3>${produto.nome}</h3>
      <p>${produto.subtitulo}</p>
    </div>
    <div class="footerNovidades">
      <div class="preco">
        <span class="icone-preco">$</span>
        <span class="valor">${produto.preco}</span>
      </div>
    </div>
  </div>
`;

const menuBtn = card.querySelector('.menu-btn');
const menu = card.querySelector('.menu');
const editarBtn = card.querySelector('.editar-produto');
const excluirBtn = card.querySelector('.excluir-produto');

// abre/fecha menu
menuBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  document.querySelectorAll('.menu').forEach(m => {
    if (m !== menu) m.style.display = 'none';
  });
  menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
});

document.addEventListener('click', () => {
  menu.style.display = 'none';
});

// Editar produto (abre o modal)
editarBtn.addEventListener('click', () => {
  menu.style.display = 'none';
  abrirModalEdicao(produto);
});

// Excluir produto
excluirBtn.addEventListener('click', () => {
  menu.style.display = 'none';
  if (confirm('Tem certeza que deseja excluir este produto?')) {
    let produtos = JSON.parse(localStorage.getItem('Produtos')) || [];
    produtos = produtos.filter(p => p.idProduto !== produto.idProduto);
    localStorage.setItem('Produtos', JSON.stringify(produtos));
    location.reload();
  }
});


        cardsWrapper.appendChild(card);
      });
    } else {
      cardsWrapper.innerHTML = '<p>Nenhum produto encontrado para esta loja.</p>';
    }
  } else {
    const cardsWrapper = document.querySelector('.cards-wrapper');
    cardsWrapper.innerHTML = '<p>Nenhum produto encontrado.</p>';
  }
});

function abrirModalEdicao(produto) {
  const modal = document.getElementById('modal-editar');
  const form = document.getElementById('form-editar-produto');
  const imagem = document.getElementById('edit-imagemExibida');
  const inputFoto = document.getElementById('edit-foto');

  document.getElementById('edit-nome').value = produto.nome;
  document.getElementById('edit-subtitulo').value = produto.subtitulo || '';
  document.getElementById('edit-categoria').value = produto.categoria || '';
  document.getElementById('edit-descricao').value = produto.descricao || '';
  document.getElementById('edit-peso').value = produto.peso || '';
  document.getElementById('edit-preco').value = produto.preco || '';
  imagem.src = produto.foto || '';
  imagem.style.display = produto.foto ? 'block' : 'none';

  modal.style.display = 'flex';

  document.querySelector('.close').onclick = () => modal.style.display = 'none';
  window.onclick = e => { if (e.target == modal) modal.style.display = 'none'; };

  inputFoto.onchange = e => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = ev => {
        imagem.src = ev.target.result;
        imagem.style.display = 'block';
      };
      reader.readAsDataURL(file);
    }
  };

  form.onsubmit = e => {
    e.preventDefault();
    let produtos = JSON.parse(localStorage.getItem('Produtos')) || [];
    const index = produtos.findIndex(p => p.idProduto === produto.idProduto);

    if (index !== -1) {
      produtos[index] = {
        ...produto,
        nome: document.getElementById('edit-nome').value,
        subtitulo: document.getElementById('edit-subtitulo').value,
        categoria: document.getElementById('edit-categoria').value,
        descricao: document.getElementById('edit-descricao').value,
        peso: document.getElementById('edit-peso').value,
        preco: document.getElementById('edit-preco').value,
        foto: imagem.src
      };
      localStorage.setItem('Produtos', JSON.stringify(produtos));
      alert('Produto atualizado com sucesso!');
      modal.style.display = 'none';
      location.reload();
    }
  };
}
document.addEventListener('DOMContentLoaded', function() {
    const inputFoto = document.getElementById('edit-foto');
    const imagemExibida = document.getElementById('edit-imagemExibida');
    const textUpload = document.getElementById('text-upload');
    const iconUpload = document.getElementById('icon-upload'); // Se você adicionou o ícone

    inputFoto.addEventListener('change', function(event) {
        if (event.target.files && event.target.files[0]) {
            const reader = new FileReader();

            reader.onload = function(e) {
                // 1. Mostrar a imagem
                imagemExibida.src = e.target.result;
                imagemExibida.style.display = 'block';

                // 2. Esconder o texto e o ícone
                textUpload.style.display = 'none';
                if (iconUpload) {
                    iconUpload.style.display = 'none';
                }
            }
            reader.readAsDataURL(event.target.files[0]);
        } else {
            // Se o usuário cancelar a seleção, garantir que o texto volte
            imagemExibida.style.display = 'none';
            imagemExibida.src = '';
            textUpload.style.display = 'block';
            if (iconUpload) {
                iconUpload.style.display = 'block';
            }
        }
    });
});