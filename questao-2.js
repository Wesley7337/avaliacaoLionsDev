let numeros = [1, 2, 3, 4, 5, 6, 7, 8];
let resultado = {
pares: [],
};
for (let num of numeros) {
    if (num % 2 === 0) {
    resultado.pares.push(num);
    }
}

console.log(resultado);
console.log("4 números são pares");