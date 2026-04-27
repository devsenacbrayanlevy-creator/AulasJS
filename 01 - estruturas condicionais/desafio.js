const precoEtanol = 4.5;
const precoGasolina = 5.89;
const tipoCombustivel = "Gasolina";
const consumoMedio = 10;
const distancia = 112;

if (tipoCombustivel === "Etanol") {
    valorGasto = (distancia / consumoMedio) * precoEtanol;
} else {
    valorGasto = (distancia / consumoMedio) * precoGasolina;
}
console.log("O valor total a ser pago é: R$ " + valorGasto.toFixed(2));