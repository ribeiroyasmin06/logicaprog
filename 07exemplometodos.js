class Pessoa {
    nome;
    idade;
    //Métodp construtor (ajuda a criar os objetos)
    constructor ( nome, idade ) {
    this.nome = nome; 
    this.idade = idade;
}

//Método comun
apresentar() {
    console.log(`Olá, meu nome é ${this.nome!`);
}

} // fim da classe Pessoa

//instanciando objeto usando o construtor
let pessoa1 = new Pessoa ( " Roberto", 33);

console.log( pessoa1);