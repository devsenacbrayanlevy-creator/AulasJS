// reduce() é um método de array que reduz uma coleção de valores a um único valor, 
// aplicando uma função acumuladora a cada elemento do array. 
// Ele é frequentemente usado para somar valores, calcular médias, 
// ou realizar outras operações de agregação.

const funcionarios = [
    { nome: 'João', salario: 3000 },
    { nome: 'Maria', salario: 4000 },
    { nome: 'Pedro', salario: 5000 }
];

// Exemplo 1: Somar os salários dos funcionários
const totalSalarios = funcionarios.reduce((acumulador, funcionario) => {
    return acumulador + funcionario.salario;
}, 0);
console.log(`Total de salários: R$ ${totalSalarios}`);