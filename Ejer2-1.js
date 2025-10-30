// Ejer 2-1
const prompt = require("prompt-sync")();
let añoNacimiento = prompt("¿En qué año naciste? ");

añoNacimiento = Number(añoNacimiento);

let añoActual = 2025;
let edad = añoActual - añoNacimiento;
console.log("Su edad es: " + edad + " años");
