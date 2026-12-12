```javascript
// Dia 6 — Expressions & Operators

// 1. Expressions, operands e operators
const sum = 10 + 5;
console.log(sum); // 15

// 2. Operadores aritméticos
console.log(10 - 5); // 5
console.log(10 * 5); // 50
console.log(10 / 5); // 2
console.log(10 % 3); // 1
console.log(2 ** 3); // 8

// 3. Incremento: postfix e prefix
let postfix = 10;
console.log(postfix++); // 10
console.log(postfix);   // 11

let prefix = 10;
console.log(++prefix); // 11

// 4. Atribuição composta
let balance = 100;
balance += 50;
balance *= 2;
console.log(balance); // 300

// 5. Comparação
console.log(10 > 5);      // true
console.log(10 === "10"); // false

// 6. Operadores lógicos e short-circuit
console.log(true && false); // false
console.log(true || false); // true
console.log(!true);         // false

false && console.log("Não será executado");
true || console.log("Não será executado");

// 7. Operador ternário
const age = 17;
const ageMessage = age >= 18 ? "Adult" : "Minor";
console.log(ageMessage); // Minor

// 8. Operadores bitwise
console.log(5 & 3); // 1
console.log(5 | 3); // 7
console.log(5 ^ 3); // 6

// 9. Concatenação de strings
let greeting = "Hello";
greeting += " World";
console.log(greeting); // Hello World

// 10. BigInt
const bigA = 100n;
const bigB = 200n;
console.log(bigA + bigB); // 300n

// 11. Operadores unários
console.log(typeof "JavaScript"); // string
console.log(-10);                 // -10
console.log(+"25");               // 25

// 12. Operador vírgula
const lastValue = (10 + 5, 20 + 5);
console.log(lastValue); // 25

// 13. Precedência e parênteses
console.log(10 + 5 * 2);   // 20
console.log((10 + 5) * 2); // 30

// 14. delete
const person = { name: "John", age: 20 };
delete person.age;
console.log(person); // { name: "John" }
```
