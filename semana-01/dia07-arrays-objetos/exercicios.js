```javascript
// ==========================================
// EXERCÍCIO 1 — CONDITIONAL STATEMENTS
// ==========================================

// Enunciado:
// Identifique o resultado da execução.

let x = 15;

if (x > 20) {
    console.log("A");
} else if (x > 10) {
    console.log("B");
} else {
    console.log("C");
}

// Solução: B
// 15 > 20 = false
// 15 > 10 = true


// ==========================================
// EXERCÍCIO 2 — LOOPS
// ==========================================

// Enunciado:
// Identifique a saída do loop.

for (let i = 1; i <= 6; i++) {
    if (i === 3) {
        continue;
    }

    console.log(i);
}

// Solução:
// 1
// 2
// 4
// 5
// 6


// ==========================================
// EXERCÍCIO 3 — FOR...OF E FOR...IN
// ==========================================

// Enunciado:
// Explique a diferença entre as estruturas
// e apresente uma situação apropriada para cada.

// Solução:

// for...of: percorre valores iteráveis.

const numbers = [10, 20, 30];

for (const value of numbers) {
    console.log(value);
}

// Resultado: 10, 20, 30


// for...in: percorre propriedades enumeráveis.

const student = {
    name: "Lucas",
    age: 17
};

for (const key in student) {
    console.log(key, student[key]);
}

// Resultado:
// name Lucas
// age 17


// ==========================================
// EXERCÍCIO 4 — EXCEPTIONAL HANDLING
// ==========================================

// Enunciado:
// Explique a função de try, catch, finally e throw.

// Solução:

// try: executa código que pode gerar exceção.
// catch: captura e trata a exceção.
// finally: executa independentemente da ocorrência de erro.
// throw: lança uma exceção manualmente.


// ==========================================
// EXERCÍCIO 5 — IMPLEMENTAÇÃO PRÁTICA
// ==========================================

// Enunciado:
// 1. Criar uma variável chamada number.
// 2. Verificar se é positivo, negativo ou zero.
// 3. Utilizar if, else if e else.
// 4. Exibir o resultado no console.

// Solução:

let number = 5;

if (typeof number !== "number" || Number.isNaN(number)) {
    console.log("Não é um número válido.");

} else if (number > 0) {
    console.log("É positivo.");

} else if (number < 0) {
    console.log("É negativo.");

} else {
    console.log("É zero.");
}

// Resultado: É positivo.


// ==========================================
// EXERCÍCIO 6 — TYPE CHECKING E COERCION
// ==========================================

// Enunciado:
// Explique o resultado de cada instrução.

let value = "5";

console.log(typeof value);
console.log(Number.isNaN(value));
console.log(value === 5);
console.log(value == 5);

// Solução:

// typeof value:
// "string"

// Number.isNaN(value):
// false

// value === 5:
// false — tipos diferentes.

// value == 5:
// true — ocorre coerção de tipos.
// A string "5" é convertida em número.
```
