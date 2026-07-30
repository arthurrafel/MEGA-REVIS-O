let primeiro = 0;
let segundo = 1;

console.log(primeiro);
console.log(segundo);

for (let i = 3; i <= 30; i++) {
    let proximo = primeiro + segundo;

    console.log(proximo);

    primeiro = segundo;
    segundo = proximo;
}
