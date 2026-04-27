let precoCombus = 5;
let gastoCombus = 10;
let distancia = 100;
let consumo = distancia / gastoCombus;
let valorGasto = consumo * precoCombus;

console.log("O valor gasto com combustível é: R$ " + valorGasto.toFixed(2));
