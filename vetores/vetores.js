import readline from 'readline-sync'

const numeros = [2,5,1,3,4,9,7,8,10,6];


let nescolhido = readline.questionInt("Escolha um numero: ")
let posicao = -1

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] === nescolhido){
        posicao = i;
        break;
    }
}

if (posicao !== -1) {
    console.log(`\nO número ${nescolhido} esta localizado na posicao ${posicao}`);
} else {
    console.log(`\nO numero ${nescolhido} nao foi encontrado!`);
}

