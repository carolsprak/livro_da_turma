 
 class Cliente {
    constructor(pessoa, contaBancaria) {
        this.pessoa = pessoa;
        this.contaBancaria = contaBancaria;
    }
    saldoBancario() {
        return this.contaBancaria.saldoDaConta();
    }

}
export default Cliente;