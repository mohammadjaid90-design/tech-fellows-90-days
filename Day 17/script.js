
console.log("Day 17 JavaScript Assignment");

// ==========================
// Task 1: Hello JavaScript
// ==========================

console.log("Hello, JavaScript!");
console.info("This is an information message");
console.warn("This is a warning message");
console.error("This is an error message");


// ==========================
// Task 2: Script Placement
// ==========================

console.log("Task 2: Script Placement");
console.log(document.querySelector("h1"));

// defer allows HTML to load before JavaScript runs
// Without defer in the head, h1 may return null
// Script at the end of body can also access h1


// ==========================
// Task 3: Variables
// ==========================

const studentName = "Jaid";
let age = 21;
let isStudent = true;

console.log(studentName);
console.log(age);
console.log(isStudent);

age = 22;
console.log("Updated age:", age);

// Uncomment the next line to see the const error
// studentName = "Rahul";

// Error: Assignment to constant variable


// ==========================
// Task 4: Undefined and Null
// ==========================

let score;

console.log("Score:", score);

score = 10;
console.log("Updated score:", score);

let mentor = null;
console.log("Mentor:", mentor);

// undefined means no value assigned
// null means intentionally empty


// ==========================
// Task 5: typeof Operator
// ==========================

console.log(typeof "Hello");
console.log(typeof 25);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);

// typeof null returns object
// This is a known JavaScript behavior


// ==========================
// Task 6: Number Quirks
// ==========================

console.log(0.1 + 0.2);
console.log(10 / 0);
console.log("abc" * 2);
console.log(Number("42"));
console.log(Number("hello"));
console.log(typeof NaN);

// 0.1 + 0.2 gives 0.30000000000000004
// 10 / 0 gives Infinity
// "abc" * 2 gives NaN
// Number("42") gives 42
// Number("hello") gives NaN
// typeof NaN gives number


// ==========================
// Task 7: Strings
// ==========================

let firstName = "Mohammad";
let lastName = 'Jaid';

console.log(firstName);
console.log(lastName);

let fullName = firstName + " " + lastName;
console.log("Full Name:", fullName);

console.log("Name Length:", fullName.length);

console.log("5" + 3);
console.log("5" - 3);

// + joins strings
// - converts string to number


// ==========================
// Task 8: Variable Naming
// ==========================

// Invalid names:
// 1stName - cannot start with a number
// first-name - hyphen is not allowed
// let - reserved keyword

// Valid names:

let validName = "Jaid";
let _count = 5;
let $price = 100;

console.log(validName);
console.log(_count);
console.log($price);


// ==========================
// Task 9: Prompt and Conversion
// ==========================

let userAge = prompt("Enter your age:");

console.log("Original type:", typeof userAge);

let numericAge = Number(userAge);

console.log("Converted type:", typeof numericAge);

let birthYear = 2026 - numericAge;

console.log("Your approximate birth year is:", birthYear);

// prompt returns a string
// Number converts the string into a number
// Cancel returns null
// Number(null) becomes 0


// ==========================
// Task 10: Debugging
// ==========================

// Fixed code:

let studentAge = 21;

// Duplicate let declaration fixed
// let studentAge = 22;

const city = "Valsad";

// const reassignment error fixed
// city = "Surat";

let secondCourse = "JavaScript";

// Variable name cannot start with a number
// 2ndCourse is invalid

let studentStatus = true;

// JavaScript uses lowercase true
// True is incorrect

let studentName2 = "Jaid";

console.log(studentName2);

// Typo nme fixed to studentName2

console.log("JavaScript");

// console.Log fixed to console.log
// JavaScript is case-sensitive

console.log("All 10 Tasks Completed!");
