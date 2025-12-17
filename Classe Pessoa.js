class Pessoa {

    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }


    cumprimentar() {
        return `Olá, meu nome é ${this.nome} e eu tenho ${this.idade} anos.`;
    }
}


const pessoa1 = new Pessoa("Ana", 25);
console.log(pessoa1.cumprimentar());  
