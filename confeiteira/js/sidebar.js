const sidebar = document.getElementById("sidebar");
const btn = document.getElementById("open_btn");

btn.addEventListener("click", () => {
    sidebar.classList.toggle("sidebar-expanded");
    sidebar.classList.toggle("open-sidebar");
});

function mostrarSecao(id) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}
