const sidebar = document.getElementById("sidebar");
const btn = document.getElementById("open_btn");

btn.addEventListener("click", () => {
    sidebar.classList.toggle("sidebar-expanded");
    sidebar.classList.toggle("open-sidebar");
});

function mostrarSecao(id) {
    document.querySelectorAll('.side-item').forEach(sec => sec.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    var page = id + ".html"
    document.getElementById('iframe').src = page
}


document.querySelectorAll('.side-item').forEach(menu => {
  menu.addEventListener('click', () => {
    mostrarSecao(menu.id);
  });
});



