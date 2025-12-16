class Empresa {
    constructor(nome, estoque) {
        this.nome = nome;
        this.estoque = estoque;
    }
    
    
    exibirEstoque() {
        return this.estoque.produtos.map(p => p.consultarProduto());
    }
}
export default Empresa;