// main.js
import  Aluno  from './aluno.js';
import  Turma  from './turma.js';
import  Professor  from './professor.js'; 
import  LivroFisico from './livro_digital.js';
import  LivroDigital from './livro_fisico.js';
import  Produto  from './produto.js';
import  Estoque  from './estoque.js';
import  CarrinhoDeCompras  from './carrinho_de_compras.js';
import  Cliente  from './cliente.js';
import  Pedido  from './pedido.js';
import  ContaCorrente  from './conta_bancaria.js';
import  Empresa  from './empresa.js';

// ========== Setup ==========
// Criando a turma
const turmaLogica = new Turma('Lógica de Programação', 60);

// Criando o aluno
const aluno = new Aluno('Ana Paula', '222.222.222-22', 'anapaula@escola.com');
aluno.matricular(turmaLogica);
// Criando professor e associando a turma
const professor = new Professor('Carlos Silva', '111.111.111-11', 'carlos@escola.com');
professor.adicionaTurmas([turmaLogica]);

// Criando aluno com conta
const contaAluno = new ContaCorrente(aluno, 80); // Aluno com R$ 80
const clienteAluno = new Cliente(aluno, contaAluno);
 

// ========== Livro Digital ==========
const livroDigital = new LivroDigital('Lógica para Iniciantes (Digital)', professor, 'Este livro apresenta os fundamentos da lógica.');

// Aluno decide comprar livro digital
console.log('\n Aluno deseja comprar 1 livro digital', livroDigital.getTitulo());
const precoLivroDigital = 50;
const produtoLivroDigital = new Produto(livroDigital.getTitulo(), precoLivroDigital);
const estoque = new Estoque();
estoque.adicionarProduto(produtoLivroDigital, 10);// 10 livros em estoque
const carrinhoAluno = new CarrinhoDeCompras(estoque);
carrinhoAluno.adicionarProduto(produtoLivroDigital, 1);
const empresa = new Empresa('Livraria do Prof. Carlos Silva', estoque);
const pedidoAluno = new Pedido(clienteAluno, empresa, carrinhoAluno, estoque);
pedidoAluno.realizarPagamento();

// ========== Livro Físico ==========
const livroFisico = new LivroFisico('Lógica para Iniciantes (Físico)', professor, 'Edição impressa do livro recomendado.');

// Criando estoque da livraria
const estoqueLivraria = new Estoque();
const produtoLivroFisico = new Produto(livroFisico.getTitulo(), 45);
estoqueLivraria.adicionarProduto( produtoLivroFisico, 15); // Só tem 15 livros em estoque

// Professor deseja comprar 20 livros para a turma
console.log('\n Professor deseja comprar 20 livros físicos para a turma', livroFisico.getTitulo());
const carrinhoProfessor = new CarrinhoDeCompras(estoqueLivraria);
carrinhoProfessor.adicionarProduto(produtoLivroFisico, 20);

const contaProfessor = new ContaCorrente(professor.nome, 2000);
const clienteProfessor = new Cliente(professor, contaProfessor);

const pedidoProfessor = new Pedido(clienteProfessor, empresa, carrinhoProfessor, estoqueLivraria);
pedidoProfessor.realizarPagamento();

