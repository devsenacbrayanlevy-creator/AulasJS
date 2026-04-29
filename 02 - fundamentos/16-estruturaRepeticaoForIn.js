// Estrutura de Repetição for...in

// for in - lê os índices ou chaves de um array ou objeto

const pessoa = {
    nome: "João",
    idade: 30,
    cidade: "São Paulo"
};

for (const atributo in pessoa) {
    console.log("O atributo " + atributo + " = " + pessoa[atributo]);
}