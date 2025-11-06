export function getHeaderConfeiteira(confeiteiraLogada, baseURL) {
    return `
    <header class="header-confeiteira">
      <div class="header-top">
        <div class="logo">
          <img src="${baseURL}assents/img/Geral/Melfy-versão final.svg" alt="Logo" />
        </div>
        <div class="menu-toggle" id="menu-toggle">
          <span></span><span></span><span></span>
        </div>
      </div>
      <nav>
        <a href="${baseURL}pages/confeiteira/adicionarProdutos.html">Criar Produto</a>
        <a href="${baseURL}pages/confeiteira/meusProdutos.html">Editar Produtos</a>
        <a href="${baseURL}pages/confeiteira/pedidos.html">Pedidos</a>
        <a href="${baseURL}pages/confeiteira/painelADM.html">Painel Administrativo</a>
        <div class="iconuser">
          <a href="${baseURL}pages/cliente/perfil.html" id="link-perfil"> 
            <i class="fas fa-user"></i>
          </a>
          <p class="nomeuser">${confeiteiraLogada?.nome || 'Confeiteira'}</p>
        </div>
      </nav>
      <div id="toggle-dark-mode" class="toggle-btn" aria-pressed="false">
        <div class="toggle-icon"></div>
      </div>
    </header>
  `;
}