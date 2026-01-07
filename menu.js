const prompt = require("prompt-sync")();

let opcao = "";

while (opcao !== "5") {
  console.log("\nMENU PRINCIPAL");
  console.log("1 - Lista de compras");
  console.log("2 - Alunos e notas");
  console.log("3 - Contatos");
  console.log("4 - Tarefas");
  console.log("5 - Sair");

  opcao = prompt("Escolha uma opção: ");

  if (opcao === "1") {
    require("./01_lista_compras");
  }

  if (opcao === "2") {
    require("./02_alunos_notas");
  }

  if (opcao === "3") {
    require("./03_lista_contatos");
  }

  if (opcao === "4") {
    require("./04_todo_list");
  }
}
