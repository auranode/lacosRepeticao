import readline from 'readline-sync'

let numero;
let soma = 0;

do {
    
    numero = readline.questionInt("\nDigite um numero inteiro: (0 para sair): ");
    
    if (numero > 0) {
        soma += numero;

    }

}while (numero !== 0);

console.log(`\nA soma dos numeros positivos digitados é ${soma}.`)