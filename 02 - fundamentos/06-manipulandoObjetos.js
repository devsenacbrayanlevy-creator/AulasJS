// Criando um objeto
let pessoa = {
  nome: "Brayan",
  idade: 30,
  profissao: "Desenvolvedor",
  taTrabalhando: true,
  saudacao: function () {
    console.log(`Olá, meu nome é ${this.nome} e eu sou um ${this.profissao}.`);
  },
};

//modificando propriedades do objeto
pessoa.idade = 31;
pessoa.profissao = "Engenheiro de Software";
 
console.log(pessoa);

pessoa.cidade = "São Paulo"; // Adicionando uma nova propriedade "cidade" ao objeto "pessoa"
console.log(pessoa);

delete pessoa.taTrabalhando;
console.log(pessoa);