// Crie um objeto com os seus dados pessoais
// Deve possui pelo menos duas propriedades nome e sobrenome
// Crie um método no objeto anterior, que mostre o seu nome completo
var humano = {
  nome: "lucas",
  sobrenome: "generoso",
  idade: 23,
  altura: 1.7,
  peso: "70kg",
  passouPerto: true,

  nomeCompleto() {
    return `${this.nome} ${this.sobrenome}`;
  },
};

// Modifique o valor da propriedade preco para 3000
var carro = {
  preco: 1000,
  portas: 4,
  marca: "Audi",
};
console.log(carro.preco);
carro.preco = 3000;
console.log(carro.preco);

// Crie um objeto de um cachorro que represente um labrador,
// preto com 10 anos, que late ao ver um homem

var cachorro = {
  raca: "labrador",
  cor: "preto",
  idade: 10,

  latir(viuHumano) {
    if (viuHumano) {
      return "auau";
    } else {
      return "nao vi ninguem";
    }
  },
};
