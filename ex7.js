let horas = Number(prompt('Horas trabalhadas:'));
let valorHora = Number(prompt('Valor da hora:'));

let salarioBruto = horas * valorHora;

let inss = salarioBruto * 0.08;
let valeTransporte = salarioBruto * 0.06;
let ir = salarioBruto * 0.1;

let salarioLiquido = salarioBruto - inss - valeTransporte - ir;

console.log('Salário Bruto: R$ ' + salarioBruto.toFixed(2));
console.log('INSS: R$ ' + inss.toFixed(2));
console.log('Vale Transporte: R$ ' + valeTransporte.toFixed(2));
console.log('IR: R$ ' + ir.toFixed(2));
console.log('Salário Líquido: R$ ' + salarioLiquido.toFixed(2));
