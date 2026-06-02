let numeros = [];

// Leitura dos 15 números
for (let i = 0; i < 15; i++) {
    numeros[i] = parseInt(prompt(`Digite o ${i + 1}º número:`));
}

// Mostra o vetor inteiro na tela
console.log("Vetor completo:", numeros);
console.log("Valores múltiplos de 10 encontrados:");

// Varredura para encontrar os múltiplos de 10 e suas posições
for (let i = 0; i < 15; i++) {
    if (numeros[i] % 10 === 0) {
        console.log(`Posição [${i}]: Valor ${numeros[i]}`);
    }
}