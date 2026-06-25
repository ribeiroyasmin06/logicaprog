//Crie uma função chamada

function calcularArea(base, altura) {
    let area = base * altura;
    return area;
}

let a = calcularArea(2, 3);
console.log(`A área do retangulo é ${n3}`);

/*Criar uma função converterCelsius(temp) que converta Celsius para Fahrenheit: (temp * 9/5) + 32 */

function coverterCelsius(temp: number):number{
    return (temp * 9/5) + 32;
}
console.log(`40 Celsius = ${converterCelsius(40)} Fahrenheit`);

/*Criar uma função saudacaoPersonalizada(nome) que
retorne "Olá, [nome]! Seja bem-vindo.*/

function saudacaoPersonalizada(nome){
    return `Olá, ${nome}! Seja bem-vindo(a).`
}
console.log(saudacaoPersonalizada("Carlos"));

let nome = "Ana"; // var GLOBAL
console.log( saudacaoPersonalizada(nome))