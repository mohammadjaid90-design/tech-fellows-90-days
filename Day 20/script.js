
console.log("DAY 20 - JAVASCRIPT LOOPS");

// TASK 1: for loop

console.log("Task 1: for loop");

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

for (let i = 10; i >= 1; i--) {
    console.log(i);
}

for (let i = 2; i <= 20; i += 2) {
    console.log(i);
}

for (let i = 5; i <= 50; i += 5) {
    console.log(i);
}


// TASK 2: Sum, Average and Factorial

console.log("Task 2: Sum, Average and Factorial");

let sum = 0;

for (let i = 1; i <= 100; i++) {
    sum += i;
}

console.log("Sum:", sum);

let evenSum = 0;

for (let i = 2; i <= 100; i += 2) {
    evenSum += i;
}

console.log("Even Sum:", evenSum);

let total = 0;

for (let i = 1; i <= 10; i++) {
    total += i;
}

console.log("Average:", total / 10);

let factorial = 1;

for (let i = 2; i <= 5; i++) {
    factorial *= i;
}

console.log("Factorial:", factorial);


// TASK 3: while loop

console.log("Task 3: while loop");

let n = 1;
let count = 0;

while (n <= 1000) {
    console.log(n);
    count++;
    n *= 2;
}

console.log("Values Printed:", count);

let num = 98765;
let digits = 0;

while (num > 0) {
    digits++;
    num = Math.floor(num / 10);
}

console.log("Digits:", digits);


// TASK 4: do...while menu

console.log("Task 4: do...while menu");

let choice;

do {
    let input = prompt(
        "1 = Say Hello\n2 = Random Number\n3 = Exit"
    );

    if (input === null) {
        console.log("Cancelled.");
        break;
    }

    choice = Number(input);

    switch (choice) {
        case 1:
            console.log("Hello!");
            break;

        case 2:
            console.log(
                Math.floor(Math.random() * 100) + 1
            );
            break;

        case 3:
            console.log("Exit");
            break;

        default:
            console.log("Invalid Option");
    }

} while (choice !== 3);


// TASK 5: break and continue

console.log("Task 5: break and continue");

for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0) {
        continue;
    }

    console.log(i);
}

for (let i = 1; i <= 100; i++) {
    if (i % 7 === 0 && i % 9 === 0) {
        console.log("Found:", i);
        break;
    }
}


// TASK 6: Nested loops

console.log("Task 6: Nested loops");

// Multiplication Grid

for (let row = 1; row <= 5; row++) {
    let line = "";

    for (let col = 1; col <= 5; col++) {
        line += String(row * col).padStart(4);
    }

    console.log(line);
}

// Right Triangle

for (let row = 1; row <= 5; row++) {
    let line = "";

    for (let star = 1; star <= row; star++) {
        line += "*";
    }

    console.log(line);
}

// Inverted Triangle

for (let row = 5; row >= 1; row--) {
    let line = "";

    for (let star = 1; star <= row; star++) {
        line += "*";
    }

    console.log(line);
}

// Centered Pyramid

const height = 5;

for (let row = 1; row <= height; row++) {
    let line = "";

    for (let space = 1; space <= height - row; space++) {
        line += " ";
    }

    for (let star = 1; star <= 2 * row - 1; star++) {
        line += "*";
    }

    console.log(line);
}


// TASK 7: Loops with strings

console.log("Task 7: Loops with strings");

// Reverse String

const word = "Hello";
let reversed = "";

for (let i = 0; i < word.length; i++) {
    reversed = word[i] + reversed;
}

console.log("Reversed:", reversed);

// Count Vowels

const text = "Hello World";
let vowels = 0;

for (let i = 0; i < text.length; i++) {
    if ("aeiouAEIOU".includes(text[i])) {
        vowels++;
    }
}

console.log("Vowels:", vowels);

// Palindrome Check

const words = ["madam", "level", "hello", "Madam"];

for (const word of words) {
    let reversed = "";
    let lower = word.toLowerCase();

    for (let i = 0; i < lower.length; i++) {
        reversed = lower[i] + reversed;
    }

    console.log(word, reversed === lower);
}


// TASK 8: Validation loop

console.log("Task 8: Validation loop");

let value;
let invalidAttempts = 0;

while (true) {
    const input = prompt(
        "Enter a number from 1 to 10 (Cancel to stop):"
    );

    if (input === null) {
        console.log("Cancelled.");
        break;
    }

    if (input.trim() === "") {
        alert("Input is empty.");
        invalidAttempts++;
        continue;
    }

    if (Number.isNaN(Number(input))) {
        alert("Please enter a valid number.");
        invalidAttempts++;
        continue;
    }

    value = Number(input);

    if (value < 1 || value > 10) {
        alert("Number must be from 1 to 10.");
        invalidAttempts++;
        continue;
    }

    break;
}

console.log("Value:", value);
console.log("Invalid Attempts:", invalidAttempts);


// TASK 9: Digits and primes

console.log("Task 9: Digits and primes");

// Sum of Digits

let number = 4823;
let digitSum = 0;

while (number > 0) {
    digitSum += number % 10;
    number = Math.floor(number / 10);
}

console.log("Digit Sum:", digitSum);

// Reverse Number

let reverseNum = 12345;
let reverse = 0;

while (reverseNum > 0) {
    let digit = reverseNum % 10;
    reverse = reverse * 10 + digit;
    reverseNum = Math.floor(reverseNum / 10);
}

console.log("Reversed Number:", reverse);

// Prime Number Check

const numbers = [17, 18, 29, 1];

for (const n of numbers) {
    let isPrime = n > 1;

    for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) {
            isPrime = false;
            break;
        }
    }

    console.log(n, isPrime);
}


// TASK 10: Debug Challenge

console.log("Task 10: Debug Challenge");
console.log("Debug challenge code is incomplete in the question.");
