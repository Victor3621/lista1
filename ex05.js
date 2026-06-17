prompt = require("prompt-sync")();

console.log("Escolha dois valores que sejam inteiros e positivos")
let num1 = parseInt(prompt("Insira o núemro 1 "));
let num2 = parseInt(prompt("Insira o núemro 2 "));
let soma = num1+num2;

console.log(`A soma entre ${num1} e ${num2} é: ` + (num1+num2));

for (i=0; i<=soma; i++){
    console.log("Numero: ", i);
}
console.log("Fim")