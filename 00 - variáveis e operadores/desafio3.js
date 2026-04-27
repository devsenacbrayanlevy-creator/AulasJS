const valorKwh = 2
const consumoKwh = 150
const Taxa = 1

const valorTotal = (valorKwh * consumoKwh) + Taxa

console.log("O valor total a ser pago é: R$ " + valorTotal.toFixed(2))