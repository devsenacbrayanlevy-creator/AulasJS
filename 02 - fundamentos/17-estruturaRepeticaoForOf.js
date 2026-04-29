//Estrutura de Repetição for...of
//O for..of é uma estrutura de repetição que itera sobre os valores de um objeto iterável, como arrays, strings, mapas, conjuntos, entre outros. Ele é mais simples e legível do que o for...in quando queremos acessar os valores diretamente.

//Exemplo de uso do for...of com um array:

const listaDeEmails = [
    "mascaco@gmail.com",
    "senlac@gmail.com",
    "fulano@gmail.com"
];

for (let email of listaDeEmails) {
    console.log(`Enviando email para: ${email}`);
}

//Exemplo de uso do for...of com uma string:
const nome = "João";
for (let letra of nome) {
    console.log(letra);
}