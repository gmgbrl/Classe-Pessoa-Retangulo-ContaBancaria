class Retangulo {
    constructor(largura, altura) {
        this.largura = largura;
        this.altura = altura;
    }

    calcularArea() {
        const area = this.largura * this.altura;
        return `A área é ${area}`;
    }

    calcularPerimetro() {
        const perimetro = 2 * (this.largura + this.altura);
        return `O perímetro é ${perimetro}`;
    }
}


const retangulo = new Retangulo(5, 10);
console.log(retangulo.calcularArea());        
console.log(retangulo.calcularPerimetro());  
