let diasDaSemana = 2; //Exemplo: terça-feira

switch (diasDaSemana) {
  case 0:
    console.log("hoje é domingo");
    break;
  case 1:
    console.log("hoje é segunda-feira");
    break;
  case 2:
    console.log("hoje é terça-feira");
    break;
  case 3:
    console.log("hoje é quarta-feira");
    break;
  case 4:
    console.log("hoje é quinta-feira");
    break;
  case 5:
    console.log("hoje é sexta-feira");
    break;
  case 6:
    console.log("hoje é sábado");
    break;
  default:
    console.log("Dia da semana inválido");
}

//desafio02

let num = 11;
if (num > 10 && num < 20) {
  console.log("O número está entre 10 e 20");
}else if (num === 5) {
  console.log("O número é igual a 5");
} else {
  console.log("Seu número é NADA");
}

//desafio03
let nome = "Brayan Levy"
let sobrenome = "Levy"

if (nome === sobrenome ) {
  console.log("O nome é igual ao sobrenome");
} else {
  console.log("O nome é diferente do sobrenome");
}