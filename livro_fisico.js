import   Livro  from './livro.js';
class LivroFisico extends Livro {
     
 
    mostrarResumo() {
        return `Digital - ${super.titulo}, por ${super.autor.nome}. ${super.resumo}`;
    }
}

export default LivroFisico;