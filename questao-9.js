let palavra = "natan";
let invertida = "";

for (let i = palavra.length - 1; i >= 0; i--) {
invertida += palavra[i];
}
if (palavra === invertida) {
console.log("Se lê igual.");
} else {
console.log("Não se lê igual.");
}