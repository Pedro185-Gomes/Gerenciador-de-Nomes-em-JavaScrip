const {question: prompt} = require("readline-sync")

const listaNomes = []

function adicionar() {
    let nome = prompt("Digite o nome: ");
    listaNomes.push(nome);
    console.log("Nome adicionado com sucesso!");
    
}
function filtrar(){
    let letra = prompt("Digite a inicial do nome: ").toLowerCase();
    const filtro = listaNomes.filter((nome)=> nome.toLowerCase().startsWith(letra));
    console.log("Nomes Filtrados: "+ filtro);
}

function buscar(){
    const busca = prompt("Digite o nome a ser buscado: ");
    const resultado = listaNomes.find((nome)=> nome === busca);
    console.log(resultado);
}
function transformar(){
    const transformar = listaNomes.map((nome)=> nome.toUpperCase());
    console.log(transformar);
}

function verificarCaracter(){
    const maisTres = listaNomes.every((nome)=> nome.length > 3);
    console.log(maisTres);
    
}
let opcao = "";

while (opcao !== "6") {
  opcao = prompt("Escolha uma opção:"
    + "\n1 - Adicionar nome"
    + "\n2 - Filtrar nomes que começam por letra inicial"
    + "\n3 - Buscar nome: especifico: "
    + "\n4 - Transformar todos os nomes em maiúsculo"
    + "\n5 - Verificar se todos os nomes tem mais de 3 caracteres"
    + "\n6 - Sair\n");
  

  if (opcao === "1") {
    adicionar();
  } else if (opcao === "2") {
    filtrar();
  } else if (opcao === "3") {
    buscar();
  } else if (opcao === "4") {
    transformar();
  } else if (opcao === "5") {
    verificarCaracter();
  } else if (opcao === "6") {
    console.log("Programa encerrado.");
  } else {
    console.log("Opção inválida, tente novamente.");
  }
}