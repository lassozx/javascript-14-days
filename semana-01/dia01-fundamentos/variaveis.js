// ============================================
// JAVASCRIPT — DIA 01
// VARIÁVEIS, ESCOPO E HOISTING
// ============================================


// ============================================
// 01. DECLARAÇÃO COM VAR
// ============================================

var nome = "Lucas";

console.log(nome); // Lucas

nome = "Pedro";

console.log(nome); // Pedro

// VAR permite reatribuição.

var nome = "Carlos";

console.log(nome); // Carlos

// VAR também permite redeclaração
// no mesmo escopo.


// ============================================
// 02. DECLARAÇÃO COM LET
// ============================================

let idade = 17;

console.log(idade); // 17

idade = 18;

console.log(idade); // 18

// LET permite reatribuição,
// mas não permite redeclaração
// no mesmo escopo.

// let idade = 19; // SyntaxError


// ============================================
// 03. DECLARAÇÃO COM CONST
// ============================================

const linguagem = "JavaScript";

console.log(linguagem);

// CONST exige inicialização
// e não permite reatribuição.

// linguagem = "Python"; // TypeError


// ============================================
// 04. DECLARAÇÃO VS. REATRIBUIÇÃO
// ============================================

// Declaração sem valor explícito

let numero;

console.log(numero); // undefined

// Reatribuição

numero = 10;

console.log(numero); // 10


// ============================================
// 05. TIPAGEM DINÂMICA
// ============================================

let valor = 100;

console.log(typeof valor); // number

valor = "Olá, mundo!";

console.log(typeof valor); // string

// Os valores possuem tipos.
// A variável não possui um tipo fixo.


// ============================================
// 06. ESCOPO DE BLOCO
// ============================================

let pontos = 100;

if (true) {
    let pontos = 200;

    console.log(pontos); // 200
}

console.log(pontos); // 100

// O bloco cria um escopo para LET.


 // ============================================
 // 07. ESCOPO DE FUNÇÃO
 // ============================================

function apresentar() {
    let usuario = "Lucas";

    console.log(usuario);
}

apresentar();

// usuario não pode ser acessada
// diretamente fora da função.

// console.log(usuario); // ReferenceError


// ============================================
// 08. VAR NÃO POSSUI ESCOPO DE BLOCO
// ============================================

var quantidade = 10;

if (true) {
    var quantidade = 20;
}

console.log(quantidade); // 20

// O IF não cria um novo escopo para VAR.


// ============================================
// 09. VAR POSSUI ESCOPO DE FUNÇÃO
// ============================================

function verificarEscopo() {
    var mensagem = "JavaScript";

    console.log(mensagem);
}

verificarEscopo();

// console.log(mensagem); // ReferenceError

// VAR declarada dentro de uma função
// permanece limitada ao escopo da função.


// ============================================
// 10. SHADOWING
// ============================================

let x = 10;

function testar() {
    let x = 20;

    console.log(x); // 20
}

testar();

console.log(x); // 10

// A variável local sombreia a externa.


// ============================================
// 11. SCOPE CHAIN
// ============================================

let curso = "JavaScript";

function mostrar() {
    console.log(curso);
}

mostrar(); // JavaScript

// O JavaScript procura o identificador
// primeiro no escopo local.
//
// Se não encontrar, procura nos
// escopos externos acessíveis.


// ============================================
// 12. HOISTING COM VAR
// ============================================

console.log(valorHoisting); // undefined

var valorHoisting = 10;

console.log(valorHoisting); // 10

// O vínculo de VAR é inicializado
// com undefined antes da execução.
//
// A atribuição de 10 acontece depois.


// ============================================
// 13. HOISTING COM LET
// ============================================

// console.log(variavelLet);
//
// let variavelLet = 10;

// RESULTADO: ReferenceError
//
// LET permanece na Temporal Dead Zone
// até sua inicialização.


// ============================================
// 14. HOISTING COM CONST
// ============================================

// console.log(variavelConst);
//
// const variavelConst = 20;

// RESULTADO: ReferenceError
//
// CONST também possui
// Temporal Dead Zone.


// ============================================
// 15. HOISTING E SHADOWING
// ============================================

var numeroExterno = 100;

function executar() {
    console.log(numeroExterno); // undefined

    var numeroExterno = 200;

    console.log(numeroExterno); // 200
}

executar();

console.log(numeroExterno); // 100

// A variável local sombreia a externa.
//
// Como foi declarada com VAR,
// começa com undefined.
//
// Depois recebe o valor 200.


// ============================================
// 16. TDZ E SHADOWING
// ============================================

// let linguagemExterna = "JavaScript";
//
// function exemploTDZ() {
//     console.log(linguagemExterna);
//
//     let linguagemExterna = "Python";
// }
//
// exemploTDZ();

// RESULTADO: ReferenceError
//
// A variável local sombreia a externa,
// mas ainda está na Temporal Dead Zone.


// ============================================
// FIM — VARIÁVEIS
// ============================================
