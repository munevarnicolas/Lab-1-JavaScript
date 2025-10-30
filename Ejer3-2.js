// Ejer 3-2
const prompt = require("prompt-sync")();
let numero = Number(prompt("Ingresa un numero: "));

if (numero > 0) 
{
    console.log("Es positivo");
} 

else if (numero < 0) 
{
    console.log("Es negativo");
} 

else 
{
    console.log("Es cero");
}