const imagens = document.querySelectorAll(".js-imagens li");
const textos = document.querySelectorAll(".js-descricao section");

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
