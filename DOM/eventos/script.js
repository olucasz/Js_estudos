// Quando o usuário clicar nos links internos do site,
// adicione a classe ativo ao item clicado e remova dos
// demais itens caso eles possuam a mesma. Previna
// o comportamento padrão desses links

const links = document.querySelectorAll("a[href^='#']");

function adicionaClasse(e) {
  e.preventDefault();
  links.forEach((item) => {
    item.classList.remove("ativo");
  });
  item.classList.add("ativo");
}

links.forEach((link) => {
  link.addEventListener("click", adicionaClasse);
});

// Selecione todos os elementos do site começando a partir do body,
// ao clique mostre exatamente quais elementos estão sendo clicados

const elementos = document.body;

function mostraElemento(e) {
  console.log(e.target);
}

elementos.addEventListener("click", mostraElemento);

// Utilizando o código anterior, ao invés de mostrar no console,
// remova o elemento que está sendo clicado, o método remove() remove um elemento
function removeElemento(e) {
  console.log(`o item foi removido`, e.target);
  // e.target.remove();
}

elementos.addEventListener("click", removeElemento);

// Se o usuário clicar na tecla (t), aumente todo o texto do site.

function aumentaTexto(event) {
  console.log(event.key);
  if (event.key === "t") {
    document.documentElement.classList.toggle("teste");
  }
}

window.addEventListener("keydown", aumentaTexto);
