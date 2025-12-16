class Livro {
    constructor(titulo, autor, resumo) {
        this.titulo = titulo;
        this.autor = autor;
        this.resumo = resumo;
    }
 
    getTitulo() {   
        return this.titulo; 
    }

    getAutor() {   
        return this.autor; 
    }
}

export default Livro;