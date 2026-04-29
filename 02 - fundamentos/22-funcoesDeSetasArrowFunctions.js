//Funções de Seta (Arrow Functions) são uma forma mais concisa de escrever funções em JavaScript. 
//Elas foram introduzidas no ECMAScript 6 (ES6) e
//são especialmente úteis para funções anônimas e callbacks.
//A sintaxe é mais curta e clara, tornando o código mais legível.

//Exemplo de função tradicional:
const saudacao = () => {
    return "Olá, mundo!";
}

console.log(saudacao()); // Imprime "Olá, mundo!" no console

// Exemplo 2:
const soma = (a, b) => {
    return a + b;
};
console.log(soma(89, 1)); // Imprime 90 no console

// Exemplo 3:
const multiplicacao = (a, b) => a * b;
console.log(multiplicacao(5, 3)); // Imprime 15 no console