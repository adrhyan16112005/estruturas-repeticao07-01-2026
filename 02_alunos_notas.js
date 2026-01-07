// Sistema de alunos e notas
const prompt = require("prompt-sync")();

let alunos = [];
let opcao = "";

while (opcao !== "3") {
  console.log("\n1 - Cadastrar aluno");
  console.log("2 - Listar alunos");
  console.log("3 - Sair");

  opcao = prompt("Escolha uma opção: ");

  if (opcao === "1") {
    let nome = prompt("Nome do aluno: ");
    let nota = prompt("Nota do aluno: ");
    alunos.push({ nome: nome, nota: nota });
  }

  if (opcao === "2") {
    console.log(alunos);
  }
}
