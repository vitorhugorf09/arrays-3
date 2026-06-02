let idadesMaiores = [];

for (let i = 0; i < 7; i++) {
    idadesMaiores[i] = parseInt(prompt(`Digite a idade da pessoa ${i + 1}:`));
}

console.log("Idades digitadas:", idadesMaiores);
console.log("Pessoas com mais de 25 anos encontradas nas posições:");

for (let i = 0; i < 7; i++) {
    if (idadesMaiores[i] > 25) {
        console.log(`Posição [${i}] (Pessoa com ${idadesMaiores[i]} anos)`);
    }
}