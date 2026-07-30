alert("conversor de salario");

let salario = 3000;
let horasTrabalhadas = 220;

    let valorhora = salario / horasTrabalhadas;
     let ValorMinuto = valorhora / 60;
      let ValorSegundo = ValorMinuto / 60;

console.log("Valor da hora:" + valorhora.toFixed(2));
console.log("Valor do minuto:" + ValorMinuto.toFixed(2));
console.log("Valor do segundo:" + ValorSegundo.toFixed(2));
