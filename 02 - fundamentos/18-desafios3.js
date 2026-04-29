//desafio 01 arrays
const frutas = ['banana', 'maçã', 'laranja', 'uva', 'abacaxi'];
console.log(frutas.length); // banana

//desafio 02 for
for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]);
}

//desafio 03 for in
let usuario = {
    nome: "Maria",
    email: "maria@gmail.com"
};

for (const chave in usuario) {
    console.log(chave + ": " + usuario[chave]);
}

//desafio 04 for of
for (let fruta of frutas) {
    console.log(fruta);
}

//desafio 5
function encontrarFruta(fruta) {
    for (let i = 0; i < frutas.length; i++) {
        if ((frutas[i] === fruta)) {
            return "fruta encontrada";
        }
    }
    return "fruta não encontrada";
}
console.log(encontrarFruta("maçã")); // fruta encontrada
console.log(encontrarFruta("melancia")); // fruta não encontrada