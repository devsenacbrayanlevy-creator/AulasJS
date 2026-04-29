//desafio 1
function numeroParOuImpar(numero) {
  if (numero % 2 === 0) {
    return true;
  } else {
    return false;
  }
}
console.log(numeroParOuImpar(4)); // Imprime "true" no console

//desafio 2
function calcularMediaAritmetica(numeros) {
  if (!Array.isArray(numeros) || numeros.length === 0) {
    return 0;
  }

  const soma = numeros.reduce((acumulador, valor) => acumulador + valor, 0);
  return soma / numeros.length;
}

console.log(calcularMediaAritmetica([1, 2, 3, 4, 5])); // Imprime 3

//desafio 3
function converterParaCaixaAlta(texto) {
  if (typeof texto !== "string") {
    return "";
  }

  return texto.toUpperCase();
}

console.log(converterParaCaixaAlta("Olá mundo")); // Imprime "OLÁ MUNDO"

//desafio 4
function verificarNumeroPrimo(numero) {
  if (typeof numero !== "number" || !Number.isInteger(numero) || numero < 2) {
    return false;
  }

  for (let divisor = 2; divisor <= Math.sqrt(numero); divisor++) {
    if (numero % divisor === 0) {
      return false;
    }
  }

  return true;
}

console.log(verificarNumeroPrimo(7)); // Imprime true
console.log(verificarNumeroPrimo(10)); // Imprime false

//desafio 5
function calcularFatorial(numero) {
  if (typeof numero !== "number" || !Number.isInteger(numero) || numero < 0) {
    return undefined;
  }

  let fatorial = 1;
  for (let i = 2; i <= numero; i++) {
    fatorial *= i;
  }

  return fatorial;
}

console.log(calcularFatorial(0)); // Imprime 1
console.log(calcularFatorial(4)); // Imprime 24
console.log(calcularFatorial(6)); // Imprime 720
