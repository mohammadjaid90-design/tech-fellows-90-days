console.log("=== DAY 20: TABLES AND PATTERNS TOOLKIT ===");

// Task 1: Ask again until a valid table number is entered; Cancel skips this task.
console.log("\n--- Task 1: Multiplication Table ---");
let tableInput = prompt("Task 1: Enter a number for its multiplication table (Cancel to skip):");
let tableNumber = null;

while (tableInput !== null) {
    const trimmedTableInput = tableInput.trim();
    const parsedTableNumber = Number(trimmedTableInput);

    if (trimmedTableInput !== "" && Number.isFinite(parsedTableNumber)) {
        tableNumber = parsedTableNumber;
        break;
    }

    alert("Please enter a valid number.");
    tableInput = prompt("Enter a number for its multiplication table (Cancel to skip):");
}

if (tableNumber === null) {
    console.log("Task 1 skipped.");
} else {
    console.log("--- Table of " + tableNumber + " ---");
    // Print ten multiples and align each answer with padStart.
    for (let multiplier = 1; multiplier <= 10; multiplier++) {
        const answer = String(tableNumber * multiplier).padStart(4, " ");
        console.log(String(tableNumber).padStart(2, " ") + " x " +
            multiplier + " = " + answer);
    }
}

// Task 2: Nested loops print tables 1 to 5 side by side.
console.log("\n--- Task 2: Tables Grid (1 to 5) ---");
for (let row = 1; row <= 10; row++) {
    let line = "";
    // Build one aligned row containing the five multiplication tables.
    for (let number = 1; number <= 5; number++) {
        line += String(number * row).padStart(4, " ");
    }
    console.log(line);
}

// Task 3: Validate the pattern height; Cancel skips all three patterns.
console.log("\n--- Task 3: Patterns ---");
let heightInput = prompt("Task 3: Enter pattern height (1 to 20, Cancel to skip):");
let height = null;

while (heightInput !== null) {
    const trimmedHeight = heightInput.trim();
    const parsedHeight = Number(trimmedHeight);

    if (
        trimmedHeight !== "" &&
        Number.isInteger(parsedHeight) &&
        parsedHeight >= 1 &&
        parsedHeight <= 20
    ) {
        height = parsedHeight;
        break;
    }

    alert("Enter a whole number from 1 to 20.");
    heightInput = prompt("Enter pattern height (1 to 20, Cancel to skip):");
}

if (height === null) {
    console.log("Task 3 skipped.");
} else {
    console.log("--- Right triangle ---");
    // Each row adds one more star to the right triangle.
    for (let row = 1; row <= height; row++) {
        let line = "";
        for (let star = 1; star <= row; star++) {
            line += "*";
        }
        console.log(line);
    }

    console.log("--- Inverted triangle ---");
    // Each row starts with the height's star count and removes one star.
    for (let row = height; row >= 1; row--) {
        let line = "";
        for (let star = 1; star <= row; star++) {
            line += "*";
        }
        console.log(line);
    }

    console.log("--- Centered pyramid ---");
    // Add leading spaces and an odd number of stars to center each row.
    for (let row = 1; row <= height; row++) {
        let line = "";
        for (let space = 1; space <= height - row; space++) {
            line += " ";
        }
        for (let star = 1; star <= (2 * row - 1); star++) {
            line += "*";
        }
        console.log(line);
    }
}

// Task 4: Use division and remainder to calculate digit sum and reverse.
console.log("\n--- Task 4: Digit Sum and Reverse ---");
let digitsInput = prompt("Task 4: Enter a positive whole number (Cancel to skip):");
let digitsNumber = null;

while (digitsInput !== null) {
    const trimmedDigits = digitsInput.trim();
    const parsedDigits = Number(trimmedDigits);

    if (
        trimmedDigits !== "" &&
        Number.isSafeInteger(parsedDigits) &&
        parsedDigits > 0
    ) {
        digitsNumber = parsedDigits;
        break;
    }

    alert("Enter a positive whole number.");
    digitsInput = prompt("Enter a positive whole number (Cancel to skip):");
}

if (digitsNumber === null) {
    console.log("Task 4 skipped.");
} else {
    let remainingDigits = digitsNumber;
    let digitSum = 0;
    let reversedNumber = 0;

    // Extract each digit with remainder and remove it with Math.floor.
    while (remainingDigits > 0) {
        const digit = remainingDigits % 10;
        digitSum += digit;
        reversedNumber = reversedNumber * 10 + digit;
        remainingDigits = Math.floor(remainingDigits / 10);
    }

    console.log(
        "Digits of " + digitsNumber + ": sum = " +
        digitSum + ", reversed = " + reversedNumber
    );
}

// Task 5: Print factorial values from 0! through 15!.
console.log("\n--- Task 5: Factorials (0 to 15) ---");
let factorial = 1;
// Update the running factorial once for each integer from 1 through 15.
for (let number = 0; number <= 15; number++) {
    if (number > 0) {
        factorial *= number;
    }
    console.log(number + "! = " + factorial);
}
// Factorials are limited to 15 because larger values eventually exceed JavaScript's safe integer precision range.

// Task 6: Test each number with a nested loop and break when it is not prime.
console.log("\n--- Task 6: Prime Numbers up to 50 ---");
let primes = [];
// Check every candidate from 2 to 50 for divisors.
for (let candidate = 2; candidate <= 50; candidate++) {
    let isPrime = true;
    // Stop checking a candidate as soon as a divisor is found.
    for (let divisor = 2; divisor <= Math.sqrt(candidate); divisor++) {
        if (candidate % divisor === 0) {
            isPrime = false;
            break;
        }
    }
    if (isPrime) {
        primes.push(candidate);
    }
}
console.log("Primes up to 50: " + primes.join(", "));

// Task 7: Build FizzBuzz values from 1 to 30.
console.log("\n--- Task 7: FizzBuzz ---");
let fizzBuzzResults = [];
// Add the matching FizzBuzz label or number for every value.
for (let number = 1; number <= 30; number++) {
    if (number % 3 === 0 && number % 5 === 0) {
        fizzBuzzResults.push("FizzBuzz");
    } else if (number % 3 === 0) {
        fizzBuzzResults.push("Fizz");
    } else if (number % 5 === 0) {
        fizzBuzzResults.push("Buzz");
    } else {
        fizzBuzzResults.push(number);
    }
}
console.log(fizzBuzzResults.join(", "));

// Task 8: Count vowels and words in the entered sentence.
console.log("\n--- Task 8: Vowel and Word Counter ---");
const sentenceInput = prompt("Task 8: Enter a sentence (Cancel to skip):");

if (sentenceInput === null) {
    console.log("Task 8 skipped.");
} else {
    const sentence = sentenceInput.trim().toLowerCase();
    const vowels = "aeiou";
    let vowelCount = 0;

    // Visit every character and count it when it is a vowel.
    for (let index = 0; index < sentence.length; index++) {
        if (vowels.includes(sentence[index])) {
            vowelCount++;
        }
    }

    const wordCount = sentence === "" ? 0 : sentence.split(/\s+/).length;
    console.log("Sentence: " + sentenceInput);
    console.log("Vowels: " + vowelCount);
    console.log("Words: " + wordCount);
}

/*
TEST RESULTS:
1. Table input 7: prints 7 x 1 = 7 through 7 x 10 = 70 with aligned answers.
2. Tables grid: prints the tables of 1, 2, 3, 4 and 5 side by side for rows 1 to 10.
3. Pattern height 5: prints right triangle, inverted triangle and centered pyramid, each with 5 rows.
4. Digits input 4823: sum = 17 and reversed = 3284.
5. Factorials: prints 0! = 1 through 15! = 1307674368000.
6. Primes: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47 (15 numbers).
7. FizzBuzz: prints 1 to 30 with Fizz, Buzz and FizzBuzz replacements.
8. Sentence "Hello World": vowels = 3 and words = 2.
9. Invalid table/height/digit inputs show an alert and ask again; Cancel exits that input loop.
*/
