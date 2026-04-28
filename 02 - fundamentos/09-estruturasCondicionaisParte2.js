// Estruturas condicionais - Parte 2
// Switch case: é uma estrutura de controle que permite
// testar uma variável ou expressão contra múltiplos valores possíveis, 
// executando um bloco de código correspondente ao valor correspondente. 
// É uma alternativa ao uso de múltiplas instruções if-else quando se tem várias condições a serem verificadas.

let fruta = "maçã";

switch (fruta) {
    case "maçã":
        console.log("O valor da maçã são R$ 2,00");
        break;
    case "banana":
        console.log("O valor da banana são R$ 1,50");
        break;
    case "laranja":
        console.log("O valor da laranja são R$ 1,00");
        break;
    default:
        console.log("Fruta não encontrada");
}