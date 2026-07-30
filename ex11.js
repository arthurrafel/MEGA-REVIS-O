let numero = Number(prompt('Digite um número:'));

let divisores = 0;
let tentativas = 0;

for (let i = 1; i <= numero; i++) {
    tentativas++;

    if (numero % i == 0) {
        divisores++;
    }
}

if (divisores == 2) {
    console.log('O número é primo.');
} else {
    console.log('O número não é primo.');
}

console.log('Quantidade de divisões realizadas: ' + tentativas);
