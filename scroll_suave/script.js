const imagens = document.querySelectorAll(".js-imagens li");
const textos = document.querySelectorAll(".js-descricao section");

function initTabMenu() {
  if (imagens.length && textos.length) {
    textos[0].classList.add("ativo");

    function mostraSection(index) {
      textos.forEach((e) => {
        e.classList.remove("ativo");
      });
      textos[index].classList.add("ativo");
    }

    imagens.forEach((img, index) => {
      img.addEventListener("click", () => {
        mostraSection(index);
      });
    });
  }
}
initTabMenu();

//criar as acordion_list para meu faq
function initAcordion() {
  const titulosFaq = document.querySelectorAll(".js-titulos dt");
  titulosFaq[0].classList.add("ativo");
  titulosFaq[0].nextElementSibling.classList.add("ativo");

  function toggleDescricao() {
    this.classList.toggle("ativo");
    this.nextElementSibling.classList.toggle("ativo");
  }

  titulosFaq.forEach((item) => {
    item.addEventListener("click", toggleDescricao);
  });
}
initAcordion();

//criar funcao para scroll section
function scrollSuave() {
  const links = document.querySelectorAll('.js-menu a[href^="#"]');

  function scrollToSelection(event) {
    event.preventDefault();
    const href = event.currentTarget.getAttribute("href");
    const section = document.querySelector(href);
    const topo = section.offsetTop;

    window.scrollTo({
      top: topo,
      behavior: "smooth",
    });
  }

  links.forEach((item) => {
    item.addEventListener("click", scrollToSelection);
  });
}
scrollSuave();
