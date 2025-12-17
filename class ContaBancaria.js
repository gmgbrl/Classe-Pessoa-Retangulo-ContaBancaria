class ContaBancaria {
    constructor(titular) {
        this.titular = titular;
        this.saldo = 0;
    }

    // Método para depositar dinheiro
    depositar(valor) {
        this.saldo += valor;
        return `Depósito de R$${valor} realizado. Saldo atual: R$${this.saldo}`;
    }

    // Método para sacar dinheiro
    sacar(valor) {
        if (valor <= this.saldo) {
            this.saldo -= valor;
            return `Saque de R$${valor} realizado. Saldo atual: R$${this.saldo}`;
        } else {
            return `Saldo insuficiente. Saldo atual: R$${this.saldo}`;
        }
    }

    // Método para consultar saldo
    consultarSaldo() {
        return `O saldo atual é R$${this.saldo}`;
    }
}

// Exemplo de uso:
const conta = new ContaBancaria("João");

console.log(conta.depositar(100));  // Depósito de R$100 realizado. Saldo atual: R$100
console.log(conta.sacar(30));       // Saque de R$30 realizado. Saldo atual: R$70
console.log(conta.consultarSaldo()); // O saldo atual é R$70
