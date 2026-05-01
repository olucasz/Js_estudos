// Crie uma função para verificar se um valor é Truthy
function isTruthy(value) {
  return !!value;
}
console.log(isTruthy(1)); // false

// Crie uma função matemática que retorne o perímetro de um quadrado
// lembrando: perímetro é a soma dos quatro lados do quadrado

function perimetro(lado) {
  return lado * 4;
}
console.log(perimetro(4));

// Crie uma função que retorne o seu nome completo
function nomeCompleto(nome, secnome, sobrenome) {
  var nomeCompleto = nome + " " + secnome + " " + sobrenome;
  return console.log(nomeCompleto);
}
console.log(nomeCompleto("lucas", "chaves", "generoso"));

// Crie uma função que verifica se um número é par
function itspar(numero) {
  var resto = numero % 2;
  if (resto === 0) {
    return "é par";
  } else {
    return "é impar";
  }
}
console.log(itspar(21));

// Crie uma função que retorne o tipo de
// dado do argumento passado nela (typeof)
function indicaTipo(tipo) {
  return typeof tipo;
}
console.log(indicaTipo("nanadi"));

// addEventListener é uma função nativa do JavaScript
// o primeiro parâmetro é o evento que ocorre e o segundo o Callback
// utilize essa função para mostrar no console o seu nome completo
// quando o evento 'scroll' ocorrer.

addEventListener("scroll", function () {
  console.log("lucas chaves");
});

// Corrija o erro abaixo
var totalPaises = 193;
function precisoVisitar(paisesVisitados) {
  return `Ainda faltam ${totalPaises - paisesVisitados} países para visitar`;
}

function jaVisitei(paisesVisitados) {
  return `Já visitei ${paisesVisitados} do total de ${totalPaises} países`;
}

precisoVisitar(20);
