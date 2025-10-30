// Ejer 5-2
const prompt = require("prompt-sync")();
let numero = Number(prompt("¿De que numero quieres la tabla de multiplicar? "));

console.log("Tabla de multiplicar del " + numero + ":");

for (let i = 1; i <= 10; i++) 
{
    let resultado = numero * i;
    console.log(numero + " x " + i + " = " + resultado);
}

console.log("Tabla completa");