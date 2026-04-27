// Objetos são estruturas de dados que permitem armazenar múltiplos valores em uma única variável, organizados em pares de chave-valor. Eles são muito úteis para representar entidades do mundo real, como pessoas, carros, ou qualquer coisa que tenha características e comportamentos.

// Criando um objeto
let pessoa = {
    nome: "Brayan",
    idade: 30,
    profissao: "Desenvolvedor",
    taTrabalhando: true,
    saudacao: function() {
        console.log(`Olá, meu nome é ${this.nome} e eu sou um ${this.profissao}.`);
    },
};

// Acessando propriedades do objeto
console.log(pessoa.nome);
console.log(pessoa.idade);
console.log(pessoa.profissao);
console.log(pessoa.taTrabalhando);
console.log(pessoa);

pessoa.saudacao(); // Chamando o método do objeto para exibir a saudação