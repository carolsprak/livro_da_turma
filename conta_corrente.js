import ContaBancaria from "./conta_bancaria.js";
class ContaCorrente extends ContaBancaria {
    saldoDaConta() {
        return this.saldo;
    }
}
export  default ContaCorrente;