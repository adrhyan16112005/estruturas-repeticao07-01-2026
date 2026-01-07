// Mini sistema de lista de compras
const prompt = require("prompt-sync")();

let compras = [];
let opcao = "";

while (opcao !== "4") {
  console.log("\n1 - Adicionar item");
  console.log("2 - Remover item");
  console.log("3 - Listar itens");
  console.log("4 - Sair");

  opcao = prompt("Escolha uma opção: ");

  if (opcao === "1") {
    let item = prompt("Digite o item: ");
    compras.push(item);
  }

  if (opcao === "2") {
    let item = prompt("Digite o item para remover: ");
    let i = compras.indexOf(item);
    if (i !== -1) {
      compras.splice(i, 1);
    }
  }

  if (opcao === "3") {
    console.log(compras);
  }
}
