// Por qual motivo o código abaixo retorna com erros?
{
  var cor = "preto";
  // const e let nao pega fora do bloco
  const marca = "Fiat";
  let portas = 4;
  console.log(cor, marca, portas); // puxei para cima
}

// Como corrigir o erro abaixo?
const dois = 2;
//tirando o const do escopo
function somarDois(x) {
  return x + dois;
}
function dividirDois(x) {
  return x + dois;
}
console.log(somarDois(4));
console.log(dividirDois(6));

// O que fazer para total retornar 500?
const numero = 50;

for (let numero = 0; numero < 10; numero++) {
  console.log(numero);
}

const total = 10 * numero;
console.log(total);
