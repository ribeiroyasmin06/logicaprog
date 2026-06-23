//Desenvolver um programa que apresente os resultados de uma tabuada de um número qualquer informado
//pelo usuário.

console.log("Informe um número ")

let num = 5 ; 
let acum = 1;

console.log (` o número informado foi: ${num}`);

for(let i = 1; i <= 10; i++){
    acum = i * 5 
    console.log(acum )
}