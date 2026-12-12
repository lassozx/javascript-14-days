```javascript
// Dia 6 — Exercícios realizados e soluções

// EXERCÍCIO 1 — Expression e Statement
// Expression produz um valor; Statement é uma instrução.
console.log(10 + 5); // 15
let ageForEx1 = 17;

// EXERCÍCIO 2 — Identificar operador e operandos
let resultForEx2 = 20 + 10;
// Operador: +
// Operandos: 20 e 10
console.log(resultForEx2); // 30

// EXERCÍCIO 3 — Incremento
let xForEx3 = 10;
console.log(xForEx3++); // 10
console.log(++xForEx3); // 12

// EXERCÍCIO 4 — Atribuição
// = atribui; += soma ao valor atual e reatribui.
let valueForEx4 = 10;
valueForEx4 += 5;
console.log(valueForEx4); // 15

// EXERCÍCIO 5 — Precedência
console.log(10 + 5 * 2); // 20

// EXERCÍCIO 6 — Operadores lógicos
console.log(true && false); // false
console.log(true || false); // true
console.log(!false);        // true

// EXERCÍCIO 7 — Operador ternário
let ageForEx7 = 17;
let resultForEx7 = ageForEx7 >= 18 ? "Adult" : "Minor";
console.log(resultForEx7); // Minor

// EXERCÍCIO 8 — Operadores bitwise
console.log(5 & 3); // 1
console.log(5 | 3); // 7
console.log(5 ^ 3); // 6

// EXERCÍCIO 9 — Atribuição composta
let numberForEx9 = 10;
numberForEx9 += 5;
numberForEx9 *= 2;
numberForEx9 -= 10;
console.log(numberForEx9); // 20

// EXERCÍCIO 10 — BigInt e Number
// BigInt e Number não podem ser misturados diretamente.
let aForEx10 = 10n;
let bForEx10 = 20n;
console.log(aForEx10 + bForEx10); // 30n

// DESAFIO — Verificação de acesso
let age = 17;
let hasPermission = true;

let access = age >= 18 && hasPermission === true
    ? "Access granted"
    : "Access denied";

console.log(access); // Access denied

// TESTE COMPLEMENTAR 1 — Incremento
let x = 5;
console.log(x++); // 5
console.log(x);   // 6
console.log(++x); // 7

// TESTE COMPLEMENTAR 2 — AND e OR
// &&: ambos truthy.
// ||: pelo menos um truthy.

// TESTE COMPLEMENTAR 3 — Operadores lógicos
let ageForTest3 = 20;
let permissionForTest3 = false;

console.log(ageForTest3 >= 18 && permissionForTest3); // false
console.log(ageForTest3 >= 18 || permissionForTest3); // true

// TESTE COMPLEMENTAR 4 — Operadores e operandos
let resultForTest4 = 8 * 4;
// Operador: *
// Operandos: 8 e 4
console.log(resultForTest4); // 32

// TESTE COMPLEMENTAR 5 — Operadores bitwise
console.log(6 & 3); // 2
console.log(6 | 3); // 7
console.log(6 ^ 3); // 5
```
