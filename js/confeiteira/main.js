import { getHeaderConfeiteira } from '../components/header-confeiteira.js';
import { getFooter } from '../components/footer.js';

document.addEventListener('DOMContentLoaded', () => {
    const confeiteiraLogada = JSON.parse(localStorage.getItem('confeiteiraLogada'));
    const headerContainer = document.getElementById('header-confeiteira');
    const footerContainer = document.getElementById('footer');

    if (!headerContainer) return;

    const baseURL = window.location.origin + "/";
    const currentYear = new Date().getFullYear();

    headerContainer.innerHTML = getHeaderConfeiteira(confeiteiraLogada, baseURL);

    if (footerContainer) {
        footerContainer.innerHTML = getFooter(baseURL, currentYear);
    }
});