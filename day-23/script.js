
// ==========================================
// DAY 23: FUNCTIONS, SCOPE AND ARRAY METHODS
// ==========================================


// TASK 1: Declarations
{
    // Prediction: square returns square, isEven checks even numbers,
    // greet returns a greeting message.

    function square(n) {
        return n * n;
    }

    function isEven(n) {
        return n % 2 === 0;
    }

    function greet(name) {
        return "Hello, " + name + "!";
    }

    console.log("TASK 1");
    console.log(square(2), square(5), square(10));
    console.log(isEven(2), isEven(7), isEven(0));
    console.log(greet("Asha"), greet("Ravi"), greet("Jaid"));
}


// TASK 2: return vs console.log
{
    // Prediction: addPrint returns undefined, addReturn returns 5.

    function addPrint(a, b) {
        console.log(a + b);
    }

    function addReturn(a, b) {
        return a + b;
    }

    const x = addPrint(2, 3);

    console.log("TASK 2");
    console.log("Value of x:", x);
    console.log(addReturn(2, 3) * 10);

    // console.log only displays a value.
    // return sends a value back to the caller.
    // A function without return gives undefined.
}


// TASK 3: Parameters
{
    // Prediction: default name will be Guest.
    // Rest parameter collects all arguments into an array.

    function greet(name = "Guest") {
        return "Hello, " + name + "!";
    }

    function sum(...numbers) {
        let total = 0;

        for (const n of numbers) {
            total += n;
        }

        return total;
    }

    function average(...numbers) {
        if (numbers.length === 0) {
            return 0;
        }

        return sum(...numbers) / numbers.length;
    }

    console.log("TASK 3");
    console.log(greet());
    console.log(greet("Asha"));
    console.log(greet("Ravi", "Kumar"));

    console.log("Sum:", sum(1, 2, 3, 4));
    console.log("Average:", average(1, 2, 3, 4));
    console.log("Empty Average:", average());
}


// TASK 4: Function Expressions and Arrow Functions
{
    // Prediction: all square functions return n * n.
    // Object return needs parentheses.

    const squareExpression = function(n) {
        return n * n;
    };

    const squareArrow = (n) => {
        return n * n;
    };

    const double = (n) => n * 2;

    const isAdult = (age) => age >= 18;

    const fullName = (first, last) => first + " " + last;

    const makeUser = (name, age) => ({ name, age });

    console.log("TASK 4");
    console.log(squareExpression(4));
    console.log(squareArrow(5));
    console.log(double(6));
    console.log(isAdult(17), isAdult(21));
    console.log(fullName("Asha", "Patel"));
    console.log(makeUser("Asha", 20));

    // Without parentheses:
    // const wrong = (name, age) => { name, age };
    // It returns undefined because braces are treated as a block.
    // Correct: (name, age) => ({ name, age })
}


// TASK 5: Scope
{
    // Prediction: global variable is accessible inside functions.
    // let is block-scoped, but var is function-scoped.

    const globalValue = "I am global";

    function showScope() {
        const functionValue = "I am local";

        console.log(globalValue);
        console.log(functionValue);

        if (true) {
            let blockLet = "Let variable";
            console.log(blockLet);
        }

        try {
            console.log(blockLet);
        } catch (error) {
            console.log("Let Error:", error.message);

            // ReferenceError: blockLet is not defined
        }

        if (true) {
            var blockVar = "Var variable";
        }

        console.log("Var outside block:", blockVar);
    }

    showScope();
    console.log("Global:", globalValue);

    // Shadowing example
    const userName = "Global Jaid";

    function showShadowing() {
        const userName = "Local Asha";
        console.log("Inside:", userName);
    }

    showShadowing();
    console.log("Outside:", userName);

    // console.log(functionValue);
    // ReferenceError: functionValue is not defined.
}


// TASK 6: Hoisting
{
    // Prediction: function declaration works before its line.
    // const arrow gives ReferenceError.
    // var function expression gives TypeError.

    console.log("TASK 6");

    sayHello();

    function sayHello() {
        console.log("Hello from declaration");
    }

    try {
        laterArrow();
    } catch (error) {
        console.log("Arrow Error:", error.name);
    }

    const laterArrow = () => {
        console.log("Later Arrow");
    };

    try {
        earlyFunction();
    } catch (error) {
        console.log("Var Error:", error.name);
    }

    var earlyFunction = function() {
        console.log("Function expression");
    };

    earlyFunction();

    // Declaration: works before its line.
    // const: ReferenceError before initialization.
    // var: TypeError because the variable is undefined.
}


// TASK 7: Small Utility Functions
{
    // Grade rules follow the study notes:
    // 90+ = A+, 80+ = A, otherwise B or below.

    function getGrade(p) {
        if (p >= 90) return "A+";
        if (p >= 80) return "A";
        return "B or below";
    }

    function calculateTotal(marksArray) {
        let total = 0;

        for (const mark of marksArray) {
            total += mark;
        }

        return total;
    }

    function isPalindrome(text) {
        const value = String(text).toLowerCase();

        return value === value.split("").reverse().join("");
    }

    function isPrime(n) {
        if (!Number.isInteger(n) || n <= 1) {
            return false;
        }

        for (let i = 2; i <= Math.sqrt(n); i++) {
            if (n % i === 0) {
                return false;
            }
        }

        return true;
    }

    function factorial(n) {
        if (!Number.isInteger(n) || n < 0) {
            return null;
        }

        let result = 1;

        for (let i = 1; i <= n; i++) {
            result *= i;
        }

        return result;
    }

    function capitalize(text) {
        const value = String(text);

        return value.length === 0
            ? ""
            : value[0].toUpperCase() + value.slice(1);
    }

    function fizzBuzz(n) {
        if (n % 3 === 0 && n % 5 === 0) return "FizzBuzz";
        if (n % 3 === 0) return "Fizz";
        if (n % 5 === 0) return "Buzz";

        return String(n);
    }

    console.log("TASK 7");

    console.log("Grades:", getGrade(95), getGrade(89.99), getGrade(0));

    console.log("Totals:",
        calculateTotal([10, 20, 30]),
        calculateTotal([]),
        calculateTotal([5, 5])
    );

    console.log("Palindrome:",
        isPalindrome("Madam"),
        isPalindrome("Hello"),
        isPalindrome("")
    );

    console.log("Prime:", isPrime(2), isPrime(1), isPrime(9));

    console.log("Factorial:",
        factorial(5),
        factorial(0),
        factorial(-2)
    );

    console.log("Capitalize:",
        capitalize("jaid"),
        capitalize("Hello"),
        capitalize("")
    );

    console.log("FizzBuzz:",
        fizzBuzz(3),
        fizzBuzz(5),
        fizzBuzz(15),
        fizzBuzz(7)
    );

    // console.assert checks

    console.assert(getGrade(90) === "A+", "Grade 90");
    console.assert(getGrade(89.99) === "A", "Grade 89.99");

    console.assert(calculateTotal([1, 2, 3]) === 6, "Total test");
    console.assert(calculateTotal([]) === 0, "Empty total");

    console.assert(isPalindrome("Level") === true, "Palindrome test");
    console.assert(isPalindrome("Hello") === false, "Not palindrome");

    console.assert(isPrime(7) === true, "Prime test");
    console.assert(isPrime(1) === false, "Prime edge case");

    console.assert(factorial(0) === 1, "Factorial zero");
    console.assert(factorial(5) === 120, "Factorial five");

    console.assert(capitalize("jaid") === "Jaid", "Capitalize test");
    console.assert(capitalize("") === "", "Empty capitalize");

    console.assert(fizzBuzz(15) === "FizzBuzz", "FizzBuzz test");
    console.assert(fizzBuzz(7) === "7", "Normal number test");

    // Palindrome ignores capital letters, not spaces or punctuation.
    // Negative factorial returns null.
}


// TASK 8: Callbacks and Array Methods
{
    // Prediction: map transforms, filter selects,
    // find finds the first match, reduce combines values.

    const marks = [72, 45, 88, 91, 33, 67];

    console.log("TASK 8");

    marks.forEach((mark, index) => {
        console.log("Index:", index, "Mark:", mark);
    });

    const boosted = marks.map(m => Math.min(m + 5, 100));

    const passed = marks.filter(m => m >= 40);

    const firstHigh = marks.find(m => m > 80);

    const firstHighIndex = marks.findIndex(m => m > 80);

    const anyBelow35 = marks.some(m => m < 35);

    const allAtLeast35 = marks.every(m => m >= 35);

    const total = marks.reduce((sum, m) => sum + m, 0);

    const highest = marks.reduce(
        (max, m) => m > max ? m : max,
        marks[0]
    );

    console.log("Boosted:", boosted);
    console.log("Passed:", passed);
    console.log("First High:", firstHigh);
    console.log("First High Index:", firstHighIndex);
    console.log("Any Below 35:", anyBelow35);
    console.log("All At Least 35:", allAtLeast35);
    console.log("Total:", total);
    console.log("Highest:", highest);

    // Results:
    // Boosted: [77, 50, 93, 96, 38, 72]
    // Passed: [72, 45, 88, 91, 67]
    // First High: 88
    // First High Index: 2
    // Any Below 35: true
    // All At Least 35: false
    // Total: 396
    // Highest: 91

    // map replaces loop + push.
    // filter replaces loop + if + push.
    // find replaces loop + if + break.
    // reduce replaces a running total loop.
}


// TASK 9: Array Methods with Objects
{
    // Prediction: map returns names, filter selects students,
    // find returns one student and reduce calculates average.

    const students = [
        { name: "Asha", marks: 85 },
        { name: "Karan", marks: 41 },
        { name: "Meena", marks: 92 },
        { name: "Ravi", marks: 56 },
        { name: "Neha", marks: 73 }
    ];

    const names = students.map(s => s.name);

    const passedNames = students
        .filter(s => s.marks >= 50)
        .map(s => s.name)
        .join(", ");

    const foundStudent = students.find(
        s => s.name === "Meena"
    );

    const averageMarks = students.reduce(
        (sum, s) => sum + s.marks, 0
    ) / students.length;

    const sortedStudents = [...students].sort(
        (a, b) => b.marks - a.marks
    );

    console.log("TASK 9");
    console.log("Names:", names);
    console.log("Passed Students:", passedNames);
    console.log("Found Student:", foundStudent);
    console.log("Average Marks:", averageMarks);
    console.log("Sorted Students:", sortedStudents);
    console.log("Original Array:", students);

    // Original array remains unchanged because we sorted a copy.
}


// TASK 10: Functions as Values
{
    // Prediction: applyTwice calls a function two times.

    function doubleValue(n) {
        return n * 2;
    }

    function squareValue(n) {
        return n * n;
    }

    function applyTwice(fn, value) {
        return fn(fn(value));
    }

    function repeat(times, action) {
        for (let i = 1; i <= times; i++) {
            action(i);
        }
    }

    console.log("TASK 10");

    console.log("Double Twice:", applyTwice(doubleValue, 3));
    console.log("Square Twice:", applyTwice(squareValue, 2));

    repeat(3, (i) => {
        console.log("Round " + i);
    });

    // A callback is a function passed to another function.
}


// TASK 11: Debug Challenge
{
    console.log("TASK 11");

    // Fix 1: Added return to send the sum back.
    function add(a, b) {
        return a + b;
    }

    console.log(add(2, 3));

    // Fix 2: Added return inside arrow function braces.
    const debugDouble = (n) => {
        return n * 2;
    };

    console.log(debugDouble(4));

    // Fix 3: Wrapped object in parentheses.
    const debugMakeUser = (name) => ({ name: name });

    console.log(debugMakeUser("Asha"));

    // Fix 4: Corrected nam to name.
    function debugGreet(name = "Guest") {
        return "Hello " + name;
    }

    // Fix 5: Added parentheses to call the function.
    console.log(debugGreet());

    // Fix 6: Used closure so count remembers its previous value.
    function counter() {
        let count = 0;

        return function() {
            count++;
            return count;
        };
    }

    const nextCount = counter();

    console.log(nextCount(), nextCount());

    // Fix 7: Used secret inside its block because let is block-scoped.
    if (true) {
        let secret = 42;
        console.log("Secret:", secret);
    }

    // console.log(secret);
    // ReferenceError: secret is not defined.
}


// ==========================================
// DAY 23 COMPLETED
// ==========================================

console.log("DAY 23 ALL TASKS COMPLETED!");
