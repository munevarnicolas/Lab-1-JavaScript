//Ejer 3-1
const prompt = require("prompt-sync")();
let edad = Number(prompt("¿Cual es tu edad? "));

if (edad >= 18) 
{
    console.log("Puedes entrar");
} 

else 
{
    console.log("No puedes entrar");
}