// ============================================
// JAVASCRIPT — DIA 01
// FUNDAMENTOS | EXEMPLOS PRÁTICOS
// ============================================


// ============================================
// 01. INTRODUÇÃO AO JAVASCRIPT
// ============================================

// Exibindo informações no console

console.log("Hello, World!");
console.log("Estudando JavaScript!");


// ============================================
// 02. STRINGS E OPERAÇÕES
// ============================================

// String literal
console.log("10 + 5"); // 10 + 5

// Adição
console.log(10 + 5); // 15

// Multiplicação
console.log(10 * 5); // 50

// Concatenação
console.log("10" + "5"); // 105

// Coerção implícita
console.log("10" + 5); // 105

// Conversão explícita
console.log(Number("10") + 5); // 15


// ============================================
// 03. DECLARAÇÃO DE VARIÁVEIS
// ============================================

// VAR — permite reatribuição e redeclaração

var linguagem = "JavaScript";

linguagem = "Python";

console.log(linguagem); // Python


// LET — permite reatribuição

let idade = 17;

idade = 18;

console.log(idade); // 18


// CONST — não permite reatribuição

const pais = "Brasil";

console.log(pais); // Brasil


// ============================================
// 04. TIPAGEM DINÂMICA
// ============================================

let valor = 10;

console.log(typeof valor); // number

valor = "JavaScript";

console.log(typeof valor); // string


// ============================================
// 05. ESCOPO DE BLOCO
// ============================================

let numero = 10;

if (true) {
    let numero = 20;

    console.log(numero); // 20
}

console.log(numero); // 10


// ============================================
// 06. ESCOPO DE FUNÇÃO
// ============================================

function apresentar() {
    let nome = "Lucas";

    console.log(nome);
}

apresentar();

// A variável nome não pode ser acessada
// diretamente fora da função.

// console.log(nome); // ReferenceError


// ============================================
// 07. VAR E ESCOPO DE BLOCO
// ============================================

var pontos = 100;

if (true) {
    var pontos = 200;
}

console.log(pontos); // 200

// VAR não possui escopo de bloco.
// As duas declarações utilizam a mesma variável.


// ============================================
// 08. SHADOWING
// ============================================

let resultado = 100;

function testarShadowing() {
    let resultado = 200;

    if (true) {
        let resultado = 300;

        console.log(resultado); // 300
    }

    console.log(resultado); // 200
}

testarShadowing();

console.log(resultado); // 100


// ============================================
// 09. SCOPE CHAIN
// ============================================

let curso = "JavaScript";

function mostrarCurso() {
    console.log(curso);
}

mostrarCurso(); // JavaScript

// A função procura curso no escopo local.
// Como não encontra, utiliza o escopo externo.


// ============================================
// 10. HOISTING COM VAR
// ============================================

console.log(exemploHoisting); // undefined

var exemploHoisting = 10;

console.log(exemploHoisting); // 10


// ============================================
// 11. TEMPORAL DEAD ZONE
// ============================================

// O exemplo abaixo provocaria ReferenceError:
//
// console.log(exemploTDZ);
//
// let exemploTDZ = 20;

// A variável existe no escopo, mas ainda
// não foi inicializada no momento do acesso.


// ============================================
// 12. HOISTING E ESCOPO DE FUNÇÃO
// ============================================

var valorExterno = 100;

function demonstrarHoisting() {
    console.log(valorExterno); // undefined

    var valorExterno = 200;

    console.log(valorExterno); // 200
}

demonstrarHoisting();

console.log(valorExterno); // 100


// ============================================
// FIM DOS EXEMPLOS — DIA 01
// ============================================
