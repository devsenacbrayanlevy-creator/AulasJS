const precoProduto = 10;
const quantidade = 5;
const valorDesconto = 2;

const valorTotal = precoProduto * quantidade
const descontoTotal = valorDesconto * quantidade
const valorFinal = valorTotal - descontoTotal


console.log("O valor total a ser pago é: R$ " + valorTotal.toFixed(2));