let quantidade = 0;
let total = 0;
let maior = 0;
let menor = 0;

while (true) {
    let preco = Number(prompt('Digite o preço do produto (0 para sair):'));

    if (preco == 0) {
        break;
    }

    quantidade++;
    total = total + preco;

    if (quantidade == 1) {
        maior = preco;
        menor = preco;
    }

    if (preco > maior) {
        maior = preco;
    }

    if (preco < menor) {
        menor = preco;
    }
}

if (quantidade > 0) {
    let media = total / quantidade;

    console.log('Quantidade de produtos: ' + quantidade);
    console.log('Valor total: R$ ' + total.toFixed(2));
    console.log('Produto mais caro: R$ ' + maior.toFixed(2));
    console.log('Produto mais barato: R$ ' + menor.toFixed(2));
    console.log('Média dos preços: R$ ' + media.toFixed(2));
} else {
    console.log('Nenhum produto foi cadastrado.');
}
