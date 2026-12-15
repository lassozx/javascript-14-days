// ==========================================
// 1. CONDITIONAL STATEMENTS
// ==========================================

// if / else if / else

let grade = 8;

if (grade >= 9) {
    console.log("Excelente!");
} else if (grade >= 7) {
    console.log("Aprovado!");
} else {
    console.log("Reprovado!");
}

// Resultado: Aprovado!


// switch

let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Invalid day.");
}

// Resultado: Wednesday


// ==========================================
// 2. LOOPS AND ITERATIONS
// ==========================================

// for

for (let i = 0; i < 3; i++) {
    console.log(i);
}

// Resultado: 0, 1, 2


// while

let counter = 0;

while (counter < 3) {
    console.log(counter);
    counter++;
}

// Resultado: 0, 1, 2


// do...while

let number = 0;

do {
    console.log(number);
    number++;
} while (number < 3);

// Resultado: 0, 1, 2


// for...of: percorre valores

const languages = ["JavaScript", "Python", "Java"];

for (const language of languages) {
    console.log(language);
}

// Resultado: JavaScript, Python, Java


// for...in: percorre propriedades

const person = {
    name: "Lucas",
    age: 20
};

for (const key in person) {
    console.log(key, person[key]);
}

// Resultado:
// name Lucas
// age 20


// ==========================================
// 3. BREAK AND CONTINUE
// ==========================================

// break: encerra o loop

for (let i = 0; i < 5; i++) {
    if (i === 3) break;

    console.log(i);
}

// Resultado: 0, 1, 2


// continue: pula a iteração atual

for (let i = 0; i < 5; i++) {
    if (i === 2) continue;

    console.log(i);
}

// Resultado: 0, 1, 3, 4


// ==========================================
// 4. EXCEPTIONAL HANDLING
// ==========================================

// try / catch / finally

try {
    console.log(undefinedVariable);
} catch (error) {
    console.log(error.name);
} finally {
    console.log("Execution finished.");
}

// Resultado:
// ReferenceError
// Execution finished.


// throw: lança uma exceção

try {
    let age = 15;

    if (age < 18) {
        throw new Error("Underage.");
    }

    console.log("Access granted.");

} catch (error) {
    console.log(error.message);
}

// Resultado: Underage.


// ==========================================
// 5. ERROR OBJECTS
// ==========================================

try {
    null.toString();
} catch (error) {
    console.log(error.name);
}

// Resultado: TypeError


// ==========================================
// 6. TYPE CHECKING
// ==========================================

let x = "5";

console.log(typeof x);
// Resultado: string

console.log(Number.isNaN(x));
// Resultado: false

console.log(x === 5);
// Resultado: false

console.log(x == 5);
// Resultado: true
