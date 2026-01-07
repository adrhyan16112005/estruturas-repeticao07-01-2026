// Sistema de tarefas (To-Do List)
const prompt = require("prompt-sync")();

let tarefas = [];
let opcao = "";

while (opcao !== "4") {
  console.log("\n1 - Adicionar tarefa");
  console.log("2 - Listar tarefas");
  console.log("3 - Concluir tarefa");
  console.log("4 - Sair");

  opcao = prompt("Escolha uma opção: ");

  if (opcao === "1") {
    let descricao = prompt("Descrição da tarefa: ");
    tarefas.push({ descricao: descricao, status: "Pendente" });
  }

  if (opcao === "2") {
    console.log(tarefas);
  }

  if (opcao === "3") {
    let numero = prompt("Número da tarefa: ");
    if (tarefas[numero]) {
      tarefas[numero].status = "Concluída";
    }
  }
}
