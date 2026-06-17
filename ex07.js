prompt = require("prompt-sync")();

let inicial = parseInt(prompt("Insira o núemro inicial "));
let final = parseInt(prompt("Insira o núemro final "));
let incremento = parseInt(prompt("Insira o valor de incremento"));

for (i=inicial; i<=final; i=i+incremento){
    console.log("Numero: ", i);
}
console.log("Fim")