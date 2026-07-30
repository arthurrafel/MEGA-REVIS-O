alert("Seja bem vindo ao caixa eletronico");

const saldo = 1000;
const saque = 200;

if (saque <= saldo)
{
    console.log("Saque realizado com sucesso!");
    console.log("Saldo atual: " + (saldo - saque));
}
else
{
    console.log("Saldo insuficiente!");
}

