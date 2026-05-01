// nomeie 3 propriedades ou métodos de strings
var str = "lucas";
// str.length
// str.split
// str.match

// nomeie 5 propriedades ou métodos de elementos do DOM
var btn = document.querySelector(".btn");

// btn.addEventListener()
// btn.appendChild()
// btn.contains()

// busque na web um objeto (método) capaz de interagir com o clipboard,
// clipboard é a parte do seu computador que lida com o CTRL + C e CTRL + V

var botaoCopiar = document.querySelector(".copyBtn");
var textoCopiado = "nada";

botaoCopiar.addEventListener("click", function () {
  var texto = document.querySelector("#input");
  var escrita = texto.value;
  var paragrafo = document.querySelector(".pr");

  function copiar(text) {
    navigator.clipboard.writeText(text);
    console.log("copiado para area de tranferencia");
    if (text !== "") {
      paragrafo.innerText = text;
    } else {
      paragrafo.innerText = "voce nao copiou nada amigao";
    }
  }
  copiar(escrita);
});
