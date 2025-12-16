import Produto from './produto.js';

class Estoque {
    constructor() {
        this.estoque = [];
    }
        
    adicionarProduto(produto, quantidade) {
        this.estoque.push({produto, quantidade});
    }
    
    getEstoque() {
        return this.estoque;
    }
   
    quantidadeProdutoEstoque(produto) {        
        if (this.estoque.length === 0) {
            return 0;
        }
        for(let i = 0; i < this.estoque.length; i++) {
            const item = this.estoque[i];
            const produtoEstoque = item.produto;             
            const quantidadeEstoque = item.quantidade; 
            if (produtoEstoque && produtoEstoque.nome === produto.getNome()) {
                return quantidadeEstoque;
            }
         }
        return 0;
    }
}
export default Estoque;