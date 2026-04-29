// Funções Anônimas
// São funções sem nome, geralmente atribuídas a variáveis ou usadas 
// como argumentos para outras funções.

//Exemplo 1: Atribuindo uma função anônima a uma variável
const saudacao = function(nome) {
    return `Olá, ${nome}!`;
};

console.log(saudacao("Maria")); // Saída: Olá, Maria!

//Exemplo 2: Usando uma função anônima como argumento para outra função
setTimeout(function() {
    console.log("essa mensagem sera exibida após 2 segundos!");
}, 2000);