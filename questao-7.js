let lista = [2, 4, 40, 22, 10];
let number = [];
for (let i = 0; i < lista.length; i++) {
let number = lista[i];
if (! number.includes(number)) {
resultado += number;
}
}
console.log("Resultado:", resultado);