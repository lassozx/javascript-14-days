```javascript
// Dia 5 - Equality Comparisons

// Loose Equality (==)
console.log(10 == "10"); // true
console.log(true == 1);  // true
console.log(false == 0); // true

// Strict Equality (===)
console.log(10 === "10"); // false
console.log(true === 1);  // false
console.log(10 === 10);   // true

// Object.is()
console.log(Object.is(5, 5));       // true
console.log(Object.is(NaN, NaN));   // true
console.log(Object.is(0, -0));      // false
```
