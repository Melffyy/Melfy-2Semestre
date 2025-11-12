const sidebar = document.getElementById("sidebar");
const btn = document.getElementById("open_btn");
const iframe = document.getElementById('iframe');

btn.addEventListener("click", () => {
    sidebar.classList.toggle("sidebar-expanded");
    sidebar.classList.toggle("open-sidebar");
});

// A função agora recebe o elemento <li>
function mostrarSecao(menuItem) {
    // 1. Limpa o 'active' de todos e adiciona no item clicado
    document.querySelectorAll('.side-item').forEach(sec => sec.classList.remove('active'));
    menuItem.classList.add('active');
    
    // 2. Obtém o nome do arquivo HTML do atributo data-page
    const pageUrl = menuItem.getAttribute('data-page'); 

    if (pageUrl) {
        // 3. Define a URL do iframe
        iframe.src = pageUrl;
    }
}


// Atualiza o Listener para passar o elemento <li> para a função
document.querySelectorAll('.side-item').forEach(menu => {
    menu.addEventListener('click', () => {
        mostrarSecao(menu); // Passa o próprio elemento 'li'
    });
});