
console.log("Day 18 - JavaScript Assignment");

// =========================
// Task 1: Arithmetic
// =========================

let a = 17;
let b = 5;

console.log(a + b);  // 22
console.log(a - b);  // 12
console.log(a * b);  // 85
console.log(a / b);  // 3.4
console.log(a % b);  // 2
console.log(a ** b); // 1419857

for (let n = 1; n <= 10; n++) {
    if (n % 2 === 0) {
        console.log(n + " is even");
    } else {
        console.log(n + " is odd");
    }
}


// =========================
// Task 2: Increment
// =========================

let count = 5;

count++;
console.log(count); // 6

++count;
console.log(count); // 7

count--;
console.log(count); // 6

console.log(count++); // 6, then count becomes 7
console.log(++count); // 8

// count++ returns old value first.
// ++count increases first and returns new value.


// =========================
// Task 3: Assignment Operators
// =========================

let total = 100;

total += 20;
console.log(total); // 120

total -= 10;
console.log(total); // 110

total *= 2;
console.log(total); // 220

total /= 4;
console.log(total); // 55

total %= 7;
console.log(total); // 6

total **= 2;
console.log(total); // 36


// =========================
// Task 4: Precedence
// =========================

console.log(2 + 3 * 4);    // 14
console.log((2 + 3) * 4); // 20
console.log(10 - 4 - 3);  // 3
console.log(2 ** 3 ** 2); // 512
console.log(10 / 2 * 5);  // 25
console.log(8 % 3 * 2);   // 4

// Parentheses are calculated first.
// Multiplication and division happen before addition.
// Exponent ** works from right to left.


// =========================
// Task 5: Comparison
// =========================

console.log(5 == "5");          // true
console.log(5 === "5");         // false
console.log(0 == false);        // true
console.log(0 === false);       // false
console.log(null == undefined); // true
console.log(null === undefined);// false
console.log(NaN === NaN);       // false
console.log("apple" < "banana");// true
console.log("10" < "9");        // true
console.log(10 < 9);             // false

// == converts types before comparing.
// === compares value and type.
// Always prefer ===


// =========================
// Task 6: Logical Operators
// =========================

let age = 20;
let hasId = true;

console.log(age >= 18 && hasId); // true
console.log(age < 18 || hasId);  // true
console.log(!hasId);             // false

console.log("" || "Guest");      // Guest
console.log(0 || 10);             // 10
console.log(0 ?? 10);             // 0
console.log(null ?? "none");      // none

console.log(Boolean(false));      // false
console.log(Boolean(0));          // false
console.log(Boolean(""));         // false
console.log(Boolean(null));       // false
console.log(Boolean(undefined));  // false
console.log(Boolean(NaN));        // false
console.log(Boolean("0"));        // true
console.log(Boolean(" "));        // true
console.log(Boolean([]));         // true
console.log(Boolean({}));         // true

// Falsy values: false, 0, "", null,
// undefined and NaN.


// =========================
// Task 7: Type Conversion
// =========================

console.log(Number(""));            // 0
console.log(Number(" 42 "));        // 42
console.log(Number("42px"));        // NaN
console.log(parseInt("42px"));      // 42
console.log(parseFloat("3.14abc")); // 3.14
console.log(Number(true));          // 1
console.log(Number(null));          // 0
console.log(Number(undefined));     // NaN

console.log("5" + 3);    // "53"
console.log("5" - 3);    // 2
console.log("5" * "2");  // 10
console.log(true + 1);   // 2

// + joins text if one side is a string.
// Other maths operators do calculations.


// =========================
// Task 8: Math and Numbers
// =========================

console.log(Math.round(4.5));  // 5
console.log(Math.floor(4.9));  // 4
console.log(Math.ceil(4.1));   // 5
console.log(Math.trunc(-4.9)); // -4
console.log(Math.max(3, 9, 1));// 9
console.log(Math.sqrt(81));    // 9
console.log(Math.abs(-7));     // 7

for (let i = 1; i <= 5; i++) {
    let randomNumber = Math.floor(Math.random() * 10) + 1;
    console.log(randomNumber);
}

console.log((3.14159).toFixed(2));        // "3.14"
console.log(typeof (3.14159).toFixed(2)); // string

// toFixed() returns a string.


// =========================
// Task 9: Template Literals
// =========================

const name = "jaid";
const age2 = 21;
const city = "Umbergaon";

// Using +
console.log("My name is " + name +
    ", I am " + age2 +
    " years old and I live in " + city + ".");

// Using template literal
console.log(`My name is ${name}, I am ${age2} years old and I live in ${city}.`);

console.log(`Next year I will be ${age2 + 1} years old.`);

const address = `House No. 12
Umbergaon
Valsad`;

console.log(address);

// Template literals use backticks and ${}


// =========================
// Task 10: String Methods
// =========================

const raw = " JavaScript is Fun ";
const text = raw.trim();

console.log(raw.length);  // 19
console.log(text.length); // 17

console.log(text.slice(0, 10));        // JavaScript
console.log(text.slice(-3));           // Fun
console.log(text.indexOf("is"));       // 11
console.log(text.includes("Fun"));     // true
console.log(text.startsWith("Java"));  // true
console.log(text.endsWith("Fun"));     // true
console.log(text.replace("Fun", "Awesome"));
console.log(text.split(" "));          // array
console.log("Ha".repeat(3));           // HaHaHa

console.log(text); // JavaScript is Fun

// String methods return a new string.
// Original text does not change.


// =========================
// Task 11: Patterns
// =========================

// A: Fix name
const input = " jaid ";
const clean = input.trim();
const fixed = clean[0].toUpperCase() + clean.slice(1).toLowerCase();

console.log(fixed); // JAID

// B: Mask phone number
const phone = "9876543210";
const masked = phone.slice(0, 2) + "X".repeat(6) + phone.slice(-2);

console.log(masked); // 98XXXXXX10

// C: Invoice number
const invoice = "INV-" + String(27).padStart(4, "0");

console.log(invoice); // INV-0027


// =========================
// Task 12: Debug Challenge
// =========================

const a2 = "10";
const b2 = 5;

// Convert string to number for addition
console.log(Number(a2) + b2); // 15

// Strict equality
console.log(a2 === "10"); // true

const userName = " jaid ";

// Store or print the returned uppercase string
console.log(userName.trim().toUpperCase());

// trim is a method, so use ()
console.log("Hello " + userName.trim());

// toFixed returns string, convert to number for maths
const percent = 45.678;
console.log(Number(percent.toFixed(2)) + 1); // 46.68

// Floating point decimals are not always exact
console.log(Number((0.1 + 0.2).toFixed(1)) === 0.3); // true

// Correct quotes so don't does not break the string
console.log("It's" + ' a "test"' + " don't");

console.log("All Day 18 Tasks Completed!");
