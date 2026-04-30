// find() Encontra o primeiro elemento que satisfaz a condição

const pessoas = [
    { nome: 'João', idade: 30 },
    { nome: 'Maria', idade: 25 },
    { nome: 'Pedro', idade: 35 }
];

const pessoaEncontrada = pessoas.find((pessoa) => pessoa.nome === "Maria");
console.log(pessoaEncontrada);