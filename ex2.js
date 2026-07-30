let segundos = Number(prompt('Digite os segundos:'));

let horas = Math.floor(segundos / 3600);

let resto = segundos % 3600;

let minutos = Math.floor(resto / 60);

let segundosFinais = resto % 60;

console.log(horas + ' hora(s)');
console.log(minutos + ' minuto(s)');
console.log(segundosFinais + ' segundo(s)');
