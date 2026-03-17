let frutas = ["Maçã", "Banana", "Laranja", "Uva"];

let indice = frutas.indexOf("Banana");
if (indice !== -1) {
 
  frutas.splice(indice, 1);
  console.log("Banana removida! Novo :", frutas);
} else {
  console.log("Fruta não encontrada");
}
