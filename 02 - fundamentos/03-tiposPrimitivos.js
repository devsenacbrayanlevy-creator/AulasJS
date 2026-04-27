// Tipos Primitivos
// String
// Number
// Boolean
// Undefined
// Null
// Symbol

// String: Representa uma sequência de caracteres, como palavras ou frases. Exemplo:
let nome = 'Brayan';
let nome2 = "Levy";
let nome3 = `tPK`;

// Number: Representa valores numéricos, tanto inteiros quanto decimais. Exemplo:
let idade = 30;
let altura = 1.75;

// Boolean: Representa um valor lógico que pode ser verdadeiro (true) ou falso (false). Exemplo:
let isStudent = true;
let isEmployed = false;

// Undefined: Representa uma variável que foi declarada, mas ainda não foi atribuída a um valor. Exemplo:
let endereco; // A variável "endereco" é declarada, mas não tem um valor atribuído, então seu valor é undefined
let telefone; // A variável "telefone" é declarada, mas não tem um valor atribuído, então seu valor é undefined

// Null: Representa a ausência intencional de um valor. Exemplo:
let salario = null; // A variável "salario" é declarada e explicitamente atribuída a null, indicando que não há um valor para o salário

// Symbol: Representa um valor único e imutável, geralmente usado como identificador. Exemplo:
let id = Symbol('id'); // A variável "id" é declarada e atribuída a um símbolo único com a descrição 'id'
let id2 = Symbol('id'); // A variável "id2" é declarada e atribuída a um símbolo único com a descrição 'id', mas é diferente do símbolo "id" mesmo tendo a mesma descrição

console.log(nome); 
console.log(nome2);
console.log(nome3); 
console.log(idade); 
console.log(altura);
console.log(isStudent);
console.log(isEmployed);
console.log(endereco);
console.log(telefone);
console.log(salario);
console.log(id);
console.log(id2);
console.log(id === id2); // Imprime false, pois cada símbolo é único, mesmo que tenham a mesma descrição