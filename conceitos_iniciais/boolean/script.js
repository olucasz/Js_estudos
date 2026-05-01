// Verifique se a sua idade é maior do que a de algum parente
var minhaIdade = 25;
var idadeParente = 25;
console.log(minhaIdade > idadeParente);
// Dependendo do resultado coloque no console 'É maior', 'É igual' ou 'É menor'
if (minhaIdade > idadeParente) {
  console.log("É maior");
} else if (minhaIdade === idadeParente) {
  console.log("É igual");
} else {
  console.log("É menor");
}

// Qual valor é retornado na seguinte expressão?
var expressao = 5 - 2 && 5 - " " && 5 - 2;
console.log(expressao);

// Verifique se as seguintes variáveis são Truthy ou Falsy
var nome = "Andre"; // Truthy
var idade = 28; // Truthy
var possuiDoutorado = false; // Falsy
var empregoFuturo; // Falsy
var dinheiroNaConta = 0; // Falsy

// Compare o total de habitantes do Brasil com China (valor em milhões)
var brasil = 207;
var china = 1340;

if (brasil > china) {
  console.log("Brasil tem mais habitantes que a China");
} else {
  console.log("Brasil tem menos habitantes que a China");
}

// O que irá aparecer no console? // vai aparecer falso, pois a comparação é feita com o operador lógico AND (&&) e a primeira expressão é falsa
if ("Gato" === "gato" && 5 > 2) {
  console.log("Verdadeiro");
} else {
  console.log("Falso");
}

// O que irá aparecer no console? // vai aparecer "Cão", pois a comparação é feita com o operador lógico OR (||) e a primeira expressão é falsa, mas a segunda expressão é verdadeira, então o resultado final é verdadeiro e o operador lógico OR retorna o valor do segundo operando, que é "Cão"
if ("Gato" === "gato" || 5 > 2) {
  console.log("Gato" && "Cão");
} else {
  console.log("Falso");
}
