let letras = ["lionsdev"];
let contagem = {};
for (let num of letras) {
    if (contagem[num]) {
contagem[num]++;
} else {
    contagem[num] = 1;
}
}
console.log(contagem);