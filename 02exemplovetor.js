//ASSUNTO: VETORES

// vetor com nome de alunos 
let alunos = ["Ana", "Bruno", "Carlos", "Diana"];

//vetor com notas de alunos
let notas = [8.5, 3, 8, 10];

//vetor com números 
let numeros = [6, 23, -7, 18, 4, 92, 15, 33, 0, 50];

console.log(alunos); // exibe os dados do vetor todo 
console.log(alunos[3]); // Diana
console.log(alunos[0]); // Ana

alunos[2] = "Antônio";
console.log(alunos); //vetor todo (agora com Antônio)

//for para pecorrer cada índice do vetor alunos
for (let cont = 0; cont < 4; cont++ ) { // o cont <4 poderia ser cont<=3, mas ele vai
    console.log(`Aluno(a) ${cont + 1} : ${alunos[cont]}`);
}

console.log ( notas ); //exibindo todas as notas 
console.log (notas [2]); // 8 

//for para pecorrer cada índice  dos dois vetores 
for (let cont = 0 ; cont < 4; cont++ ) {
    console.log ( ` Nome: ${alunos [cont]} - Nota: ${notas[cont]}`);
}

console.log (alunos.length); // Tamanho do vetor : 4 


//exemplo for clássico 
for (let cont = 0 ; cont < alunos.length; cont++ ){
    console.log( `Aluno(a) ${cont + 1} : ${alunos[cont]}` );
}

//exemplo com for of
for (let aluno of alunos) {
    consle.log(`Nome: ${aluno}`);
} 

// exemplo forEach
alunos.forEach(function(aluno, indice){
    console.log(`índice: ${indice}, aluno: ${aluno}`);
});

alunos.push("Raimundo");

console.log( numeros );

//shift - remove do início do vetor 
alunos.shift ();
console.log(numeros)

//ordem crescente 
numeros.sort( (a,b)=> a - b );
console.log(numeros);

//ordem decrescente 
numeros.sort( (a, b) >= b - a );
console.log(numeros);
