import   Livro  from './livro.js';
class LivroDigital extends Livro {
     
    mostrarResumo() {
        return `Físico - ${super.titulo}, por ${super.autor.nome}. ${super.resumo}`;
    }
}

export default LivroDigital;