import  Pessoa  from "./pessoa.js";

class Aluno extends Pessoa {
    constructor(nome, cpf, email) {
        super(nome, cpf, email);
        this.turmas = [];
    }

    matricular(turma) {
        this.turmas.push(turma);
    }

    consolidarTurma(turma, notas) {
        let somaNotas = 0.0;
        for(let i = 0; i < notas.length; i++) {
            somaNotas += notas[i];
        }
        let media = somaNotas / notas.length;
        return `Disciplina: ${turma.nomeDisciplina}, Média: ${media.toFixed(2)}`;
    }
}
export default Aluno;