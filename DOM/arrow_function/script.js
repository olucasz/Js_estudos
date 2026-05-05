// Mostre no console cada parágrado do site
const paragrafos = document.getElementsByTagName("p");
const arrayP = Array.from(paragrafos);

// arrayP.forEach((item) => {
//   console.log(item);
// });

// Mostre o texto dos parágrafos no console

arrayP.forEach((item) => {
  console.log(item.innerText);
});

// Como corrigir os erros abaixo:
const imgs = document.querySelectorAll("img");

imgs.forEach((item, index) => {
  console.log(item, index);
}); //aqui ta certo

let i = 0;
imgs.forEach(() => {
  console.log(i++);
});

imgs.forEach(() => i++);
