// Lista de contatos
const prompt = require("prompt-sync")();

let contatos = [];
let opcao = "";

while (opcao !== "4") {
  console.log("\n1 - Adicionar contato");
  console.log("2 - Remover contato");
  console.log("3 - Listar contatos");
  console.log("4 - Sair");

  opcao = prompt("Escolha uma opção: ");

  if (opcao === "1") {
    let nome = prompt("Nome: ");
    let telefone = prompt("Telefone: ");
    contatos.push({ nome: nome, telefone: telefone });
  }

  if (opcao === "2") {
    let nome = prompt("Nome para remover: ");
    contatos = contatos.filter(c => c.nome !== nome);
  }

  if (opcao === "3") {
    console.log(contatos);
  }
}
