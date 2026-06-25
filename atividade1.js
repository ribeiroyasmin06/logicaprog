//Crie um array com exatamente 5 números inteiros e exiba todos os elementos no console. Tente as três formas de iteração.

let numeros = [2, 6, 8, 9, 3]

// Usando for clássico
for (let i = 0; i < numeros.length; i++) {
console.log("Índice " + i + ": " + numeros[i]);
}
// Usando for...of
for (let num of numeros) {
console.log(num);
}
// Usando forEach
numeros.forEach((num, i) => {
console.log(`Posição ${i}: ${num}`);
});