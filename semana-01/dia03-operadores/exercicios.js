// ### Exercício 1 — Identificação

// Identifique o tipo de dado de cada variável:

let nome = "Lucas"; - string
let idade = 17; - number
let aprovado = true; - boolean
let resultado; - undefined
let usuario = null; - null
let numero = 12345678901234567890n; - bigInt


// ### Exercício 2 — typeof

// Qual será o resultado de cada instrução?

console.log(typeof "JavaScript"); - string
console.log(typeof 42); - number
console.log(typeof false); - boolean
console.log(typeof undefined); - undefined
console.log(typeof null); - null
console.log(typeof 42n); - bigInt


// Exercício 3 — Objetos

const programador = {
    nome: "lasso",
    idade: 17,
    linguagem: "JavaScript",
    estudandoJs: true,
}
console.log(programador.nome)
console.log(programador.idade)
console.log(programador.linguagem)
console.log(programador.estudandoJs)


// Exercício 4 — Raciocínio

// 4.1 undefined é uma variavel que é vazia porque só foi iniciada e ninguem atribui nada a ela, null é uma variavel que é vazia porque alguem olhou pra ela e falou "voce vai ser vazia" e foi la e atribui null pra ela

// 4.2 number são inteiros normais e eles tem um tamanho maximo de bits na memoria que podem ocupar, bigInt é um numero que ocupa mais bits na memoria e por isso consegue armazenar valores muito grandes

// 4.3 isso é uma das bizarrices do JavaScript

// 4.4 porque eles sao usados para ser o id unico de cada coisa entao nao podem ser iguais eles tem que ser diferentes
