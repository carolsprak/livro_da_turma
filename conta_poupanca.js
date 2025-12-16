import ContaBancaria from "./conta_bancaria.js";
class ContaPoupanca extends ContaBancaria {
    saldoDaConta() {
        return this.saldo * 1.1;
    }
}
export  default ContaPoupanca;