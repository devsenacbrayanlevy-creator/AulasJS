// Operadores lógicos

// && - AND (E lógico): Retorna true se ambos os operandos forem verdadeiros.
// || - OR (OU lógico): Retorna true se pelo menos um dos operandos for verdadeiro.
// ! - NOT (NÃO lógico): Inverte o valor lógico do operando.

// Exemplo do operador E (&&)
let x = 5
let y = 10

if (x > 0 && y > 0) {
    console.log("Ambos x e y são positivos");
}else {
    console.log("Pelo menos um dos números não é positivo");
}

// Exemplo do operador OU lógico (||)
let a = -3
let b = 7

if (a > 0 || b > 0) {
    console.log("Pelo menos um dos valores é maior que zero");
} else {
    console.log("Nenhum dos números é positivo");
}

// Exemplo do operador NÃO lógico (!)
let souDesenvolvedor = true

if (!souDesenvolvedor) {
    console.log("Você não é um desenvolvedor");
} else {
    console.log("Você é um desenvolvedor");
}