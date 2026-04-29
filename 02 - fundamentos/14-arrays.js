// Arrays são objetos que aramazenam listas de valores em uma única variável.

//declarando um array
let frutas = ["maçã", "banana", "laranja"];

//acessando elementos do array
console.log(frutas[2]);

//adicionando elementos ao array
frutas.push("uva");
console.log(frutas);

//removendo elementos do array
let ultimaFruta = frutas.pop();
console.log(frutas);
console.log(ultimaFruta);
