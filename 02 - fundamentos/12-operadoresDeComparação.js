// Operadores lógicos de comparação
// Em JavaScript, os operadores de comparação são usados para 
// comparar valores e retornar um valor booleano (true ou false) 
// com base na comparação. Os principais operadores de comparação incluem:

// Igualdade (==): Retorna true se os operandos forem iguais, ignora o tipo de dado.
// Estritamente igual (===): Retorna true se os operandos forem iguais e do mesmo tipo de dado.
// Desigualdade (!=): Retorna true se os operandos não forem iguais, ignora o tipo de dado.
// Estritamente desigual (!==): Retorna true se os operandos não forem iguais ou não forem do mesmo tipo de dado.
// Maior que (>): Retorna true se o operando da esquerda for maior que o da direita.
// Menor que (<): Retorna true se o operando da esquerda for menor que o da direita.
// Maior ou igual (>=): Retorna true se o operando da esquerda for maior ou igual ao da direita.
// Menor ou igual (<=): Retorna true se o operando da esquerda for menor ou igual ao da direita.

// Igualdade (==)
console.log("igual (==)");
console.log(5 == "5"); // true, porque realiza a coersão de tipo
console.log(5 == 5); // true
console.log(5 == 10); // false

// Estritamente igual (===)
console.log("estritamente igual (===)");
console.log(5 === "5"); // false, porque os tipos são diferentes
console.log(5 === 5); // true
console.log(5 === 10); // false

// Desigualdade (!=)
console.log("desigualdade (!=)");
console.log(5 != "5"); // false, porque realiza a coersão de tipo
console.log(5 != 5); // false
console.log(5 != 10); // true

// Estritamente desigual (!==)
console.log("estritamente desigual (!==)");
console.log(5 !== "5"); // true, porque os tipos são diferentes
console.log(5 !== 5); // false
console.log(5 !== 10); // true

// Maior que (>)
console.log("maior que (>)");
console.log(10 > 5); // true
console.log(5 > 10); // false
console.log(5 > 5); // false

// Menor que (<)
console.log("menor que (<)");
console.log(10 < 5); // false
console.log(5 < 10); // true
console.log(5 < 5); // false

// Maior ou igual (>=)
console.log("maior ou igual (>=)");
console.log(10 >= 5); // true
console.log(5 >= 10); // false
console.log(5 >= 5); // true

// Menor ou igual (<=)
console.log("menor ou igual (<=)");
console.log(10 <= 5); // false
console.log(5 <= 10); // true
console.log(5 <= 5); // true