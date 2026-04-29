//Escopo em JavaScript
//O escopo determina a visibilidade e o acesso às variáveis e funções em diferentes partes do código. Existem dois tipos principais de escopo: global e local.

//Escopo Global
let escopoGlobal = "Eu sou uma variável global";

function mostrarEscopoGlobal() {
  let escopoLocal = "Eu sou uma variável local";
  console.log(escopoLocal); // Acessa a variável local
}

mostrarEscopoGlobal(); // Saída: Eu sou uma variável global
console.log(escopoLocal); // Saída: Eu sou uma variável local
console.log(escopoGlobal); // Saída: Eu sou uma variável global
