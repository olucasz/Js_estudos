// Duplique o menu e adicione ele em copy

const menu = document.querySelector(".menu");
const copy = document.querySelector(".copy");
const textoCopy = copy.querySelector("p");

const cloneMenu = menu.cloneNode(true);

copy.insertBefore(cloneMenu, textoCopy);
// copy.appendChild(cloneMenu);

// Selecione o primeiro DT da dl de Faq
const dt = document.querySelector(".faq-lista");
const primeiraDT = dt.firstElementChild;

// Selecione o DD referente ao primeiro DT
const dtReferente = primeiraDT.nextElementSibling;

// Substitua o conteúdo html de .faq pelo de .animais

const faq = document.querySelector(".faq");
const animais = document.querySelector(".animais");

faq.outerHTML = animais.outerHTML;
