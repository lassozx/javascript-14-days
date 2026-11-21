// ============================================
// JAVASCRIPT — DIA 01
// EXERCÍCIOS RESOLVIDOS
// ============================================


// ============================================
// EXERCÍCIO 01 — OPERAÇÕES
// ============================================

// Qual será a saída?

console.log("10 + 5");
console.log(10 + 5);
console.log(10 * 5);

// RESPOSTAS:
// 10 + 5
// 15
// 50

// EXPLICAÇÃO:
// A primeira instrução contém uma string.
// As outras realizam operações matemáticas.


// ============================================
// EXERCÍCIO 02 — REATRIBUIÇÃO
// ============================================

let numero = 10;

numero = 20;

console.log(numero);

// RESPOSTA: 20
//
// EXPLICAÇÃO:
// LET permite reatribuir valores.
// A variável inicialmente recebe 10,
// mas posteriormente recebe 20.


// ============================================
// EXERCÍCIO 03 — CONST
// ============================================

const linguagem = "JavaScript";

// linguagem = "Python";

// RESPOSTA: TypeError
//
// EXPLICAÇÃO:
// CONST não permite reatribuição.
// A linha foi comentada para evitar
// a interrupção da execução.


// ============================================
// EXERCÍCIO 04 — REDECLARAÇÃO
// ============================================

let idade = 17;

// let idade = 18;

// RESPOSTA: SyntaxError
//
// EXPLICAÇÃO:
// Não podemos redeclarar uma variável
// utilizando LET no mesmo escopo.


// ============================================
// EXERCÍCIO 05 — TIPAGEM DINÂMICA
// ============================================

let valor = 10;

valor = "JavaScript";

console.log(valor);

// RESPOSTA: JavaScript
//
// EXPLICAÇÃO:
// JavaScript possui tipagem dinâmica.
// Uma variável LET pode receber valores
// de diferentes tipos.


// ============================================
// EXERCÍCIO 06 — ESCOPO DE BLOCO
// ============================================

let pontos = 10;

if (true) {
    let pontos = 20;

    console.log(pontos);
}

console.log(pontos);

// RESPOSTAS:
// 20
// 10
//
// EXPLICAÇÃO:
// As variáveis pertencem a escopos diferentes.
// A variável interna sombreia a externa.


// ============================================
// EXERCÍCIO 07 — ESCOPO DE FUNÇÃO
// ============================================

function exemplo() {
    var mensagem = "Olá, mundo!";
}

exemplo();

// console.log(mensagem);

// RESPOSTA: ReferenceError
//
// EXPLICAÇÃO:
// VAR possui escopo de função.
// A variável mensagem não pode ser
// acessada diretamente fora da função.


// ============================================
// EXERCÍCIO 08 — VAR E ESCOPO
// ============================================

var quantidade = 17;

if (true) {
    var quantidade = 18;
}

console.log(quantidade);

// RESPOSTA: 18
//
// EXPLICAÇÃO:
// VAR não possui escopo de bloco.
// As duas declarações pertencem
// ao mesmo escopo.


// ============================================
// EXERCÍCIO 09 — ESCOPO ANINHADO
// ============================================

let resultado = 100;

function teste() {
    let resultado = 200;

    if (true) {
        let resultado = 300;

        console.log(resultado);
    }

    console.log(resultado);
}

teste();

console.log(resultado);

// RESPOSTAS:
// 300
// 200
// 100
//
// EXPLICAÇÃO:
// Cada console.log acessa a variável
// correspondente ao escopo mais próximo.


// ============================================
// EXERCÍCIO 10 — HOISTING COM VAR
// ============================================

console.log(nome);

// O identificador nome será inicializado
// antecipadamente com undefined.

var nome = "JavaScript";

console.log(nome);

// RESPOSTAS:
// undefined
// JavaScript
//
// EXPLICAÇÃO:
// O vínculo de VAR é inicializado
// com undefined durante a preparação
// do escopo.
//
// A atribuição acontece posteriormente.


// ============================================
// EXERCÍCIO 11 — HOISTING COM LET
// ============================================

// let valorLocal = 10;
//
// function verificar() {
//     console.log(valorLocal);
//
//     let valorLocal = 20;
// }
//
// verificar();

// RESPOSTA: ReferenceError
//
// EXPLICAÇÃO:
// Existe uma variável local valorLocal.
//
// Ela sombreia a variável externa,
// mas ainda está na Temporal Dead Zone
// no momento do console.log.


// ============================================
// EXERCÍCIO 12 — HOISTING EM FUNÇÕES
// ============================================

var valorGlobal = 100;

function verificarHoisting() {
    console.log(valorGlobal);

    var valorGlobal = 200;

    console.log(valorGlobal);
}

verificarHoisting();

console.log(valorGlobal);

// RESPOSTAS:
// undefined
// 200
// 100
//
// EXPLICAÇÃO:
// A função possui sua própria variável.
//
// O hoisting inicializa essa variável
// local com undefined.
//
// A variável externa continua
// armazenando o valor 100.


// ============================================
// EXERCÍCIO 13 — SCOPE CHAIN
// ============================================

let tecnologia = "JavaScript";

function mostrarTecnologia() {
    console.log(tecnologia);
}

mostrarTecnologia();

// RESPOSTA: JavaScript
//
// EXPLICAÇÃO:
// Como não existe uma variável
// tecnologia no escopo da função,
// o JavaScript procura no escopo externo.


// ============================================
// EXERCÍCIO 14 — TEMPORAL DEAD ZONE
// ============================================

// let nivel = 50;
//
// if (true) {
//     console.log(nivel);
//
//     let nivel = 100;
// }

// RESPOSTA: ReferenceError
//
// EXPLICAÇÃO:
// A variável local nivel sombreia
// a variável externa.
//
// Entretanto, ela ainda não foi
// inicializada no momento do acesso.


// ============================================
// FIM DOS EXERCÍCIOS — DIA 01
// ============================================
