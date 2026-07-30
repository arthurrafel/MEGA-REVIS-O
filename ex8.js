let vitorias = Number(prompt('Vitórias:'));
let empates = Number(prompt('Empates:'));
let derrotas = Number(prompt('Derrotas:'));

let jogos = vitorias + empates + derrotas;

let pontos = vitorias * 3 + empates;

let aproveitamento = (pontos / (jogos * 3)) * 100;

console.log('Pontuação: ' + pontos);
console.log('Aproveitamento: ' + aproveitamento.toFixed(2) + '%');

if (aproveitamento >= 80) {
    console.log('Excelente');
} else if (aproveitamento >= 60) {
    console.log('Bom');
} else if (aproveitamento >= 40) {
    console.log('Regular');
} else {
    console.log('Péssimo');
}
