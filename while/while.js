import readline from 'readline-sync'


// OPÇOES

const generos = [
    "Invalido",
    "Mulher Cis",
    "Homem Cis",
    "Nao Binarie",
    "Mulher Trans",
    "Homem Trans",
    "Outros",
];

const cargos = [
    "Invalido",
    "Backend",
    "Frontend",
    "Mobile",
    "FullStack",
]

const cadastro = [];
let continua = readline.keyInYN("Quer entrar na pesquisa?");

while(continua){

    let idade = readline.question("Digite sua idade: ");
    let genero = readline.questionInt("Digite sua identidade de genero: \n1-Mulher Cis \n2-Homem Cis \n3-Nao Binarie \n4-Mulher Trans \n5-Homem trans")
    let cargo = readline.questionInt("Digite seu cargo: \n1-Backend \n2-Frontend \n3 -Mobile \n4-FullStack")


    let generoTexto = generos[genero] || "Nao informado";
    let cargoTexto = cargos[cargo] || "Não informado";

    cadastro.push({ idade,genero: generoTexto, cargo: cargoTexto});
    continua = readline.keyInYN("Quer cadastrar outro colaborador?");
}
    
console.table(cadastro);

let totalBackend = 0;
let mulheresFrontend = 0;
let homensMobile40 = 0;
let nbFullStack30 = 0;
let somaIdades = 0;

for(let pessoa of cadastro){
    let idade = Number(pessoa.idade);
    somaIdades += idade;

    if (pessoa.cargo === "Backend"){
        totalBackend++;
    }
    if (
        pessoa.cargo === "Frontend" &&
        (pessoa.genero === "Mulher Cis" || pessoa.genero === "Mulher Trans")
    ) {
        mulheresFrontend++;
    }
    if (
        pessoa.cargo === "Mobile" &&
        (pessoa.genero === "Homem Cis" || pessoa.genero === "Homem Trans")&&
        idade > 40
    ) {
        homensMobile40
    }
    if(pessoa.cargo === "Fullstack" && pessoa.genero === "Não Binarie" && idade< 30){
        nbFullStack30++;
    }

let totalPessoas = cadastro.length;
let mediaIdade = somaIdades / totalPessoas;

console.log("\n===== Resultados da Pesquisa ======");
console.log(`Total de pessoas desenvolvedoras Backend: ${totalBackend}`)
console.log(`Mulheres desenvolvedoras Frontend: ${mulheresFrontend}`);
console.log(`Homens desenvolvedores Mobile maiores de 40: ${homensMobile40}`);
console.log(`Nao binaries desenvolvedores Fullstack menores de 30 anos: ${nbFullStack30}`);
console.log(`Total de pessoas participantes: ${totalPessoas}`);
console.log(`Media de idade dos participantes: ${mediaIdade.toFixed(1)} anos`);

}
