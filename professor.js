import  Pessoa  from "./pessoa.js";

class Professor extends Pessoa {
    constructor(nome, cpf, email) {
        super(nome, cpf, email);
        this.turmas = [];
    }


    adicionaTurmas(turma) {
        this.turmas.push(turma);
    }


    cargaHoraria() {
        let total = 0
        for (let i = 0; i < this.turmas.length; i++) {
            total += this.turmas[i].getCargaHoraria();
        }    
        return total;
    }
}

export default Professor;