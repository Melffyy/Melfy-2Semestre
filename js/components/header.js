export function getHeader(usuarioLogado, baseURL) {
    const headerNaoLogado = `
        <header class="melfy-header">
            <div class="container-header-and-footer">
                <div class="header-content">
                    <!-- Logo -->
                    <a href="${baseURL}index.html" class="header-logo">
                        <img src="${baseURL}assents/img/Logo/logo-melfy-dark.svg" alt="Melfy" class="logo-image">
                    </a>

                    <!-- Navegação Desktop -->
                    <nav class="nav-desktop">
                        <a href="${baseURL}index.html" class="nav-link">Início</a>
                        <a href="${baseURL}pages/cliente/doces.html" class="nav-link">Doces</a>
                        <a href="${baseURL}pages/sobre.html" class="nav-link">Sobre</a>
                    </nav>

                    <!-- Ações Mobile -->
                    <div class="header-actions">
                        <a href="${baseURL}pages/cliente/carrinho.html" class="header-icon">
                            <i class="fas fa-shopping-bag"></i>
                        </a>
                        <a href="${baseURL}pages/login.html" class="header-icon">
                            <i class="fas fa-user"></i>
                        </a>
                        <button class="mobile-menu-toggle" id="mobileMenuToggle">
                            <i class="fas fa-bars"></i>
                        </button>
                    </div>
                </div>

                <!-- Menu Mobile -->
                <div class="mobile-menu" id="mobileMenu">
                    <nav class="mobile-nav">
                        <a href="${baseURL}index.html" class="mobile-nav-link">Início</a>
                        <a href="${baseURL}pages/cliente/doces.html" class="mobile-nav-link">Doces</a>
                        <a href="${baseURL}pages/sobre.html" class="mobile-nav-link">Sobre</a>
                    </nav>
                </div>
            </div>
        </header>
    `;

    const headerLogado = `
        <header class="melfy-header">
            <div class="container-header-and-footer">
                <div class="header-content">
                    <!-- Logo -->
                    <a href="${baseURL}index.html" class="header-logo">
                        <img src="${baseURL}assents/img/Logo/logo-melfy.svg" alt="Melfy" class="logo-image">
                    </a>

                    <!-- Navegação Desktop -->
                    <nav class="nav-desktop">
                        <a href="${baseURL}index.html" class="nav-link">Início</a>
                        <a href="${baseURL}pages/cliente/doces.html" class="nav-link">Doces</a>
                        <a href="${baseURL}pages/sobre.html" class="nav-link">Sobre</a>
                    </nav>

                    <!-- Ações Usuário Logado -->
                    <div class="header-actions">
                        <a href="${baseURL}pages/cliente/carrinho.html" class="header-icon">
                            <i class="fas fa-shopping-bag"></i>
                            <span class="cart-count" id="cartCount"></span>
                        </a>
                        <a href="${baseURL}pages/cliente/perfil.html" class="user-profile">
                            <div class="user-avatar">
                                <i class="fas fa-user"></i>
                            </div>
                            <span class="user-name">${usuarioLogado?.nome || 'Usuário'}</span>
                        </a>
                        <button class="mobile-menu-toggle" id="mobileMenuToggle">
                            <i class="fas fa-bars"></i>
                        </button>
                    </div>
                </div>

                <!-- Menu Mobile -->
                <div class="mobile-menu" id="mobileMenu">
                    <nav class="mobile-nav">
                        <a href="index.html" class="mobile-nav-link">Início</a>
                        <a href="doces.html" class="mobile-nav-link">Doces</a>
                        <a href="sobre.html" class="mobile-nav-link">Sobre</a>
                    </nav>
                </div>
            </div>
        </header>
    `;

    return usuarioLogado ? headerLogado : headerNaoLogado;
}