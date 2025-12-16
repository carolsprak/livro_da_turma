class ContaBancaria {
    constructor(titular, saldo) {
        this.titular = titular;
        this.saldo = saldo;
    }

    getTitular() { 
        return this.titular.getNome();
    }

    saldoDaConta() { 
        return this.saldo;
    }
}
export default ContaBancaria;