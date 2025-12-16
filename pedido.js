class Pedido {
    constructor(cliente, empresa, carrinho, estoque) {
        this.cliente = cliente;
        this.empresa = empresa;
        this.carrinho = carrinho;
        this.estoque = estoque;
    }
        
    realizarPagamento() {
        //console.log(this.cliente, this.empresa, this.carrinho, this.estoque);
        const total = this.carrinho.totalCarrinho(); 
        if(this.carrinho.totalCarrinho() === 0) {
            return console.log("Pagamento não realizado.");
        }
        if (this.cliente.saldoBancario() >= total ) {             
            return console.log("Pagamento realizado com sucesso!");
        } else {
            return console.log("Pagamento não realizado.");
        }
    }
}
export default Pedido;