import { getHeader } from './components/header.js';
import { getFooter } from './components/footer.js';

document.addEventListener('DOMContentLoaded', () => {
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    const headerContainer = document.getElementById('header');
    const footerContainer = document.getElementById('footer');

    if (!headerContainer) return;

    const baseURL = window.location.origin + "/";
    const currentYear = new Date().getFullYear();

    headerContainer.innerHTML = getHeader(usuarioLogado, baseURL);

    if (footerContainer) {
        footerContainer.innerHTML = getFooter(baseURL, currentYear);
    }

    if (usuarioLogado) {
        const nomeElem = headerContainer.querySelector('.user-name');
        if (nomeElem) nomeElem.textContent = usuarioLogado.nome || 'Usuário';

        window.atualizarContadorSacola = function () {
            const sacola = JSON.parse(localStorage.getItem('Sacola')) || [];
            const totalItens = sacola.filter(item => item.idUsuario === usuarioLogado.id)
                .reduce((acc, item) => acc + item.quantidade, 0);
            const contador = document.getElementById('cartCount');
            if (!contador) return;
            if (totalItens > 0) {
                contador.textContent = totalItens;
                contador.classList.add('visible');
            } else {
                contador.classList.remove('visible');
            }
        };

        atualizarContadorSacola();
        window.addEventListener('storage', (e) => {
            if (e.key === 'Sacola') atualizarContadorSacola();
        });
    }

    // ===== FUNCIONALIDADES DO HEADER =====
    
    // Inicializar menu mobile
    function initMobileMenu() {
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        const mobileMenu = document.getElementById('mobileMenu');
        
        if (mobileMenuToggle && mobileMenu) {
            mobileMenuToggle.addEventListener('click', () => {
                const isActive = mobileMenu.classList.contains('active');
                
                if (isActive) {
                    mobileMenu.classList.remove('active');
                    mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                } else {
                    mobileMenu.classList.add('active');
                    mobileMenuToggle.innerHTML = '<i class="fas fa-times"></i>';
                }
            });

            // Fechar menu ao clicar em um link
            mobileMenu.querySelectorAll('.mobile-nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.remove('active');
                    mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                });
            });
        }
    }

    // Destacar link ativo
    function highlightActiveLink() {
        const currentPage = window.location.pathname.split('/').pop();
        
        // Destacar links do header
        document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
            const linkHref = link.getAttribute('href');
            if (linkHref && (linkHref === currentPage || linkHref.endsWith(currentPage))) {
                link.classList.add('active');
            }
        });

        // Destacar links do footer
        document.querySelectorAll('.footer-link').forEach(link => {
            const linkHref = link.getAttribute('href');
            if (linkHref && (linkHref === currentPage || linkHref.endsWith(currentPage))) {
                link.style.fontWeight = '700';
                link.style.color = '#78350f';
            }
        });
    }

    // Header hide/show no scroll
    function initScrollBehavior() {
        let lastScroll = 0;
        const header = document.querySelector('.melfy-header');
        
        if (!header) return;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll <= 100 || currentScroll < lastScroll) {
                // Scroll para cima ou no topo
                header.style.transform = 'translateY(0)';
            } else {
                // Scroll para baixo
                header.style.transform = 'translateY(-100%)';
            }
            
            lastScroll = currentScroll;
        });
    }

    // ===== INICIALIZAR TUDO =====
    initMobileMenu();
    highlightActiveLink();
    initScrollBehavior();

    // Re-inicializar quando componentes forem atualizados (SPA)
    const observer = new MutationObserver(() => {
        initMobileMenu();
        highlightActiveLink();
    });

    if (headerContainer) {
        observer.observe(headerContainer, { childList: true, subtree: true });
    }

    // Exportar funções globais se necessário
    window.melfyComponents = {
        atualizarContadorSacola: window.atualizarContadorSacola,
        highlightActiveLink,
        initMobileMenu
    };
});