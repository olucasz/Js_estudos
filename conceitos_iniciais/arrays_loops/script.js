// Crie uma array com os anos que o Brasil ganhou a copa
// 1959, 1962, 1970, 1994, 2002

var ganhouCopa = ["1959", "1962", "1970", "1994", "2002"];

var botaoMostrar = document.querySelector(".btn-mostrar");

botaoMostrar.addEventListener("click", function () {
  console.log("entrou aqui");
  var body = document.getElementById("teste");
  console.log("passou pela div");
  ganhouCopa.forEach(function (array) {
    // quero criar uma lista e printar os itens do array
    var li = document.createElement("li");
    li.innerText = `o brasil ganhou copa em ${array}`;
    body.appendChild(li);
  });
});
// Interaja com um loop nas frutas abaixo e pare ao chegar em Pera
var frutas = ["Banana", "Maçã", "Pera", "Uva", "deuCerto"];

for (let index = 0; index < frutas.length; index++) {
  if (frutas[index] === "Pera") {
    console.log("achei a pera");
    break;
  } else {
    console.log(frutas[index]);
  }
}

// Coloque a última fruta da array acima em uma variável,
// sem remover a mesma da array.

var ultima = frutas[frutas.length - 1];
console.log(ultima);
