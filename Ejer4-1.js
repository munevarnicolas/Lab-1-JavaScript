// Ejer 4-1
const prompt = require("prompt-sync")();

let numero = Number(prompt("Ingresa un numero: "));
let contador = 1;

while (contador <= numero) 
{
    console.log(contador);
    contador++; 
}

console.log("¡El conteo ha terminado!");