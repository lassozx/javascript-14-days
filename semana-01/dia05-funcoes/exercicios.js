```javascript
// Dia 5 - Equality Comparisons
// Exercícios resolvidos

// Exercício 1
console.log(10 == "10");  // true
console.log(10 === "10"); // false
console.log(20 == 20);    // true
console.log(20 === "20"); // false

// Exercício 2
console.log(true == 1);   // true
console.log(true === 1);  // false
console.log(false == 0);  // true
console.log(false === 0); // false

// Exercício 3
console.log(Object.is(5, 5));       // true
console.log(Object.is(5, "5"));     // false
console.log(Object.is(NaN, NaN));   // true
console.log(Object.is(0, -0));      // false

// Exercício 4
let a = 10;
let b = "10";
let c = 10;

console.log(a == b);          // true
console.log(a === b);         // false
console.log(a === c);         // true
console.log(Object.is(a, c)); // true
```
