class Turma {
    constructor(nomeDisciplina, cargaHoraria) {
        this.nomeDisciplina = nomeDisciplina;
        this.cargaHoraria = cargaHoraria;
    }
    
    
    dadosDaTurma() {
        return `Disciplina: ${this.nomeDisciplina}, Carga Horária: ${this.cargaHoraria}h`;
    }
    
    
    getCargaHoraria() {
        return this.cargaHoraria;
    }
}

export default Turma;