let maior;
let menor;
let soma = 0;
let maiores = 0;
let menores = 0;

for (let i = 1; i <= 15; i++) {
    let idade = Number(prompt('Digite a idade da pessoa ' + i + ':'));

    soma = soma + idade;

    if (i == 1) {
        maior = idade;
        menor = idade;
    }

    if (idade > maior) {
        maior = idade;
    }

    if (idade < menor) {
        menor = idade;
    }

    if (idade >= 18) {
        maiores++;
    } else {
        menores++;
    }
}

let media = soma / 15;

console.log('Maior idade: ' + maior);
console.log('Menor idade: ' + menor);
console.log('Média: ' + media.toFixed(2));
console.log('Maiores de idade: ' + maiores);
console.log('Menores de idade: ' + menores);
