// Retorne no console todas as imagens do site
const imagens = document.getElementsByTagName("img");

// Retorne no console apenas as imagens que começaram com a palavra imagem
const palavraImg = document.querySelectorAll('img[src^="img/imagem"]');

// Selecione todos os links internos (onde o href começa com #)
const linksS = document.querySelectorAll("a");
const links = document.querySelectorAll('[href^="#"]');

// Selecione o primeiro h2 dentro de .animais-descricao
const primeiro = document.querySelector(".animais-descricao h2");

// Selecione o último p do site
const todos = document.getElementsByTagName("p");
const ultimo = todos[todos.length - 1];
