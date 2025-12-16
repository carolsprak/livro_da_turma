class CarrinhoDeCompras {
    
    constructor(estoque) {        
        this.carrinho = []; 
        this.estoque = estoque;
    } 

    
    adicionarProduto(produto, quantidade) { 

        let quantidadeEstoque = this.estoque.quantidadeProdutoEstoque(produto); 
        if (quantidadeEstoque < quantidade) {
            return console.log(`Não tem quantidade suficiente em estoque para ${produto.nome}`);
        }
        this.carrinho.push({produto, quantidade});
        return console.log(`Produto ${produto.nome} adicionado ao carrinho.`);
    }

    
    totalCarrinho() {
        let total = 0;
        if (this.carrinho.length === 0) {
            return 0;
        }
        for(let i = 0; i < this.carrinho.length; i++) { 
            const item = this.carrinho[i];
            total += item.produto.preco * item.quantidade;
         }         
         return total;
    }
}
export default CarrinhoDeCompras;