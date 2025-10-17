// Scroll suave para âncoras
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const destino = document.querySelector(this.getAttribute('href'));
    destino.scrollIntoView({ behavior: 'smooth' });
  });
});

// Botão de voltar ao topo
const topBtn = document.getElementById("topBtn");

window.onscroll = function () {
  topBtn.style.display = (window.scrollY > 300) ? "block" : "none";
};

topBtn.onclick = function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
