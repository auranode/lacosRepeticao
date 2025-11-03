import readline from 'readline-sync';

let pares = 0;
let impares = 0;

for (let i = 1; i <= 10; i++) {
  let numero = readline.questionInt(`Digite o ${i} numero: `);

  if (numero % 2 === 0) {
    pares++;
  } else {
    impares++;
  }
}

console.log(`\nQuantidade de numeros pares: ${pares}`);
console.log(`Quantidade de numeros ímpares: ${impares}`);

