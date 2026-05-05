// Adicione a classe ativo a todos os itens do menu
const menu = document.querySelectorAll(".menu a");

menu.forEach((item) => {
  item.classList.add("ativo");
});

// Remove a classe ativo de todos os itens do menu e mantenha apenas no primeiro
menu.forEach((item, index) => {
  if (item.classList.contains("ativo") && index !== 0) {
    item.classList.remove("ativo");
    // console.log(item.classList);
  } else {
    // console.log(item.classList);
  }
});

// Verifique se as imagens possuem o atributo alt
const img = document.querySelectorAll("img");
// console.log(img);

img.forEach((img) => {
  const possuiAtributo = img.hasAttribute("alt");
  // console.log(img, possuiAtributo);
});

// Modifique o href do link externo no menu
const linkExterno = document.querySelector(".menu li:last-child a");
console.log(linkExterno);

linkExterno.setAttribute("href", "https://clinicaafetivamente.com.br");
console.log("alterou");
console.log(linkExterno.getAttribute("href"));
