// Verifique a distância da primeira imagem
// em relação ao topo da página

const primeiraImg = document.querySelector("img");
const distancia = primeiraImg.offsetTop;
// console.log(distancia);

// Retorne a soma da largura de todas as imagens

const todasImg = document.querySelectorAll("img");

function larguraTotal() {
  let resultado = 0;
  todasImg.forEach((img) => {
    const rect = img.getBoundingClientRect();
    resultado += rect.width;
  });
  return resultado;
}

const largura = larguraTotal();

// Verifique se os links da página possuem
// o mínimo recomendado para telas utilizadas
// com o dedo. (48px/48px de acordo com o google)

const links = document.querySelectorAll("a");

links.forEach((link) => {
  const linkH = link.getBoundingClientRect().height;
  const linkW = link.getBoundingClientRect().width;

  if (linkH > 48 && linkW > 48) {
    console.log(linkH, linkW, "possui acessibilidade");
  } else {
    console.log(linkH, linkW, "nao possui ");
  }
});

// Se o browser for menor que 720px,
// adicione a classe menu-mobile ao menu
const menu = document.querySelector(".menu");
const tela = window.innerWidth;
console.log("tamanho da tela: ", tela);

function adicionaMobile() {
  if (tela < 720) {
    menu.classList.add("menu-mobile");
    console.log("adicionou");
    console.log(menu.classList);
  } else {
    console.log("diminui mais chefe");
  }
}

const tela2 = window.matchMedia("(max-width: 720px)").matches;
if (tela2) {
  console.log("adicionou o menu mobile");
  menu.classList.add("menu-mobile");
} else {
  console.log("diminui mais chefe");
}
