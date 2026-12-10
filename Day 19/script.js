
console.log("Day 19 - JavaScript Conditionals");

// Task 1: if and else
let age = Number(prompt("Enter your age:"));

if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}

// Test: 17 = Minor, 18 = Adult, 19 = Adult
// abc becomes NaN, so comparison is false and prints Minor.
// This is wrong because invalid input should be validated first.


// Task 2: else if ladder
let temperature = Number(prompt("Enter temperature:"));

if (temperature <= 0) {
    console.log("Freezing");
} else if (temperature <= 15) {
    console.log("Cold");
} else if (temperature <= 30) {
    console.log("Pleasant");
} else {
    console.log("Hot");
}

// Test: 0 = Freezing, 15 = Cold, 30 = Pleasant, 31 = Hot
// If <= 30 is checked first, lower temperatures also print Pleasant.
// Conditions run from top to bottom.


// Task 3(a): Logical conditions
let driveAge = 20;
let hasLicense = true;

if (driveAge >= 18 && hasLicense) {
    console.log("You can drive");
} else {
    console.log("You cannot drive");
}

// Four combinations
console.log(18 >= 18 && true);  // true
console.log(18 >= 18 && false); // false
console.log(17 >= 18 && true);  // false
console.log(17 >= 18 && false); // false


// Task 3(b): Ticket price
function ticketPrice(age, isStudent) {
    if (age < 5) {
        return "Free";
    } else if (isStudent || age >= 60) {
        return "Discounted";
    } else {
        return "Full price";
    }
}

console.log(ticketPrice(4, false));  // Free
console.log(ticketPrice(10, true));  // Discounted
console.log(ticketPrice(20, false)); // Full price
console.log(ticketPrice(60, false)); // Discounted
console.log(ticketPrice(70, true));  // Discounted
console.log(ticketPrice(5, false));  // Full price


// Task 4: Ranges
function checkRange(n) {
    if (n >= 1 && n <= 100) {
        console.log(n, "is between 1 and 100");
    } else {
        console.log(n, "is outside the range");
    }
}

checkRange(0);
checkRange(1);
checkRange(100);
checkRange(101);


// Leap year
function checkLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
        console.log(year, "is a leap year");
    } else {
        console.log(year, "is not a leap year");
    }
}

checkLeapYear(1900);
checkLeapYear(2000);
checkLeapYear(2024);
checkLeapYear(2026);


// Task 5: FizzBuzz
let num = Number(prompt("Enter a number for FizzBuzz:"));

if (num % 3 === 0 && num % 5 === 0) {
    console.log("FizzBuzz");
} else if (num % 3 === 0) {
    console.log("Fizz");
} else if (num % 5 === 0) {
    console.log("Buzz");
} else {
    console.log(num);
}

// Test: 15 = FizzBuzz, 9 = Fizz, 10 = Buzz, 7 = 7
// If both check is last, 15 prints Fizz because divisible by 3
// matches first. Always check both divisors before individual ones.


// Task 6(a): switch - day
let day = Number(prompt("Enter day number (1-7):"));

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
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
    case 7:
        console.log("Weekend");
        break;
    default:
        console.log("Invalid day");
}


// Task 6(b): switch - month
let month = Number(prompt("Enter month number (1-12):"));

switch (month) {
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
        console.log("31 days");
        break;
    case 4:
    case 6:
    case 9:
    case 11:
        console.log("30 days");
        break;
    case 2:
        console.log("28 days");
        break;
    default:
        console.log("Invalid month");
}

// Number() converts prompt input to a number.
// switch uses strict comparison (===).


// Task 7: Ternary
let marks = 55;
let result = marks >= 40 ? "Pass" : "Fail";
console.log(result);

let evenOdd = 8 % 2 === 0 ? "Even" : "Odd";
console.log(evenOdd);

let total = 450;
let delivery = total >= 500 ? 0 : 40;
console.log(delivery);

// Ternary rewritten using if else
let status;

if (marks >= 40) {
    status = "Pass";
} else {
    status = "Fail";
}

console.log(status);

// Nested ternary
let score = 75;
let grade = score >= 80 ? "A" : score >= 40 ? "Pass" : "Fail";
console.log(grade);

// if else if is easier to read with three or more outcomes.


// Task 8: Input validation
let username = prompt("Enter username:");
let errors = "";

if (username === null || username.trim() === "") {
    errors += "- Username cannot be empty or cancelled\n";
} else {
    if (username.length < 3) {
        errors += "- Username must be at least 3 characters\n";
    }

    if (username.length > 12) {
        errors += "- Username must not be longer than 12 characters\n";
    }

    if (username.includes(" ")) {
        errors += "- Username must not contain spaces\n";
    }
}

if (errors === "") {
    console.log(`Welcome, ${username}!`);
} else {
    console.error(errors);
}

// Tests: Cancel, empty, ab, asha sharma, asha123, 13-letter name


// Task 9: Truthy and falsy
if (0) console.log("runs");       // Does not run
if ("0") console.log("runs");     // Runs
if ("") console.log("runs");      // Does not run
if ([]) console.log("runs");      // Runs
if (null) console.log("runs");    // Does not run
if (NaN) console.log("runs");     // Does not run
if ("false") console.log("runs"); // Runs
if (" ") console.log("runs");     // Runs

// if (age) is a bad check because age 0 is falsy.
// If 0 is a valid age, compare the value explicitly.


// Task 10: Debug challenge
let debugAge = 18;

if (debugAge === 18) { // === compares; = assigns
    console.log("Exactly 18");
}

if (debugAge > 12 && debugAge < 20) {
    // Both sides need complete comparisons.
    console.log("Teen");
}

if (debugAge === 18 || debugAge === 20) {
    // Compare both choices with age.
    console.log("18 or 20");
}

if (debugAge >= 18) {
    // Semicolon after if would end the condition early.
    console.log("Adult");
}

const debugDay = 3;

switch (debugDay) {
    case 1:
        console.log("Mon");
        break; // Prevents fall-through
    case 2:
        console.log("Tue");
        break;
    case 3: // Number 3 matches, not string "3"
        console.log("Wed");
        break;
}

const debugResult = debugAge >= 18 ? "Adult" : "Minor";
// Ternary requires both true and false values.
console.log(debugResult);

console.log("All Day 19 tasks completed!");
