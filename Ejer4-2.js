// Ejer 4-2
const prompt = require("prompt-sync")();

let contraseña = prompt("Ingresa la contraseña: ");

while (contraseña !== "1234") 
{
    contraseña = prompt("Ingresa la contraseña: ");
}

console.log("Contraseña correcta");