class Pessoa {
    constructor(nome, cpf, email) {
        this.nome = nome;
        this.cpf = cpf;
        this.email = email;
    }

    getNome() {
        return this.nome;
    }

    getCpf() {
        return this.cpf;
    }

    getEmail() {
        return this.email;
    }
}

export default Pessoa;