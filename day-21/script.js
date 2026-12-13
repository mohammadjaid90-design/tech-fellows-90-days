
 // DAY 21 DAILY TASKS: ARRAYS

// TASK 1: Create and Access
// Prediction: First item apple, last item grape, index 10 undefined.

const fruits = ["apple", "banana", "mango", "orange", "grape"];

console.log("TASK 1");

console.log(fruits[0]);
console.log(fruits[fruits.length - 1]);
console.log(fruits.at(-1));
console.log(fruits[10]);
console.log(fruits.length);
console.log(Array.isArray(fruits));
console.log(typeof fruits);


// TASK 2: Add and Remove
// Prediction: push and unshift return new length.
// pop and shift return removed items.

console.log("TASK 2");

const fruitList = ["apple", "banana", "mango"];

fruitList[1] = "kiwi";
console.log(fruitList);

console.log(fruitList.push("orange"));
console.log(fruitList);

console.log(fruitList.pop());
console.log(fruitList);

console.log(fruitList.unshift("grape"));
console.log(fruitList);

console.log(fruitList.shift());
console.log(fruitList);


// TASK 3: Slice and Splice
// Prediction: slice does not change original array.
// splice changes the original array.

console.log("TASK 3");

const numbers = [10, 20, 30, 40, 50];

console.log(numbers.slice(1, 4));
console.log(numbers.slice(-2));
console.log(numbers.slice());

console.log(numbers);

numbers.splice(2, 1);
console.log(numbers);

numbers.splice(1, 0, 99);
console.log(numbers);

numbers.splice(0, 2, "a", "b");
console.log(numbers);


// TASK 4: Searching
// Prediction: indexOf returns position or -1.
// includes returns true or false.

console.log("TASK 4");

const names = ["Asha", "Ravi", "Meena"];

console.log(names.indexOf("Ravi"));
console.log(names.indexOf("Karan"));

console.log(names.includes("Meena"));
console.log(names.includes("Karan"));

const newName = "Karan";

if (!names.includes(newName)) {
    names.push(newName);
}

console.log(names);

if (!names.includes(newName)) {
    names.push(newName);
}

console.log(names);


// TASK 5: Reference Trap
// Prediction: b.push will also change a.
// Copies will not change the original array.

console.log("TASK 5");

const a = [1, 2, 3];
const b = a;

b.push(4);

console.log(a);

const c = [...a];
const d = a.slice();

c.push(5);
d.push(6);

console.log(a);
console.log(c);
console.log(d);

console.log([1, 2] === [1, 2]);
console.log(a === b);


// TASK 6: Join, Split and Concat
// Prediction: split creates an array.
// join converts an array to text.

console.log("TASK 6");

const colors = "red,green,blue".split(",");

console.log(colors);
console.log(colors.join(" - "));

const arr1 = ["red", "green"];
const arr2 = ["blue", "yellow"];

console.log(arr1.concat(arr2));
console.log([...arr1, ...arr2]);

const sentence = "I love JavaScript";

console.log(sentence.split(" ").reverse().join(" "));


// TASK 7: Sorting
// Prediction: Default sort treats numbers as text.
// Numeric sorting will arrange numbers correctly.

console.log("TASK 7");

const nums = [10, 9, 1, 100];

console.log(nums.sort());

console.log(nums.sort((a, b) => a - b));

console.log(nums.sort((a, b) => b - a));

const namesList = ["banana", "apple", "Cherry"];

console.log(namesList.sort());


// TASK 8: Loops with Arrays
// Prediction: Sum 396, average 66.
// Highest 91, lowest 33, five marks are 40 or more.

console.log("TASK 8");

const marks = [72, 45, 88, 91, 33, 67];

let sum = 0;
let highest = marks[0];
let lowest = marks[0];
let count = 0;

const passed = [];

for (let i = 0; i < marks.length; i++) {

    sum += marks[i];

    if (marks[i] > highest) {
        highest = marks[i];
    }

    if (marks[i] < lowest) {
        lowest = marks[i];
    }

    if (marks[i] >= 40) {
        count++;
        passed.push(marks[i]);
    }

    console.log("Index:", i, "Mark:", marks[i]);
}

console.log("Sum:", sum);
console.log("Average:", sum / marks.length);
console.log("Highest:", highest);
console.log("Lowest:", lowest);
console.log("Marks 40 or more:", count);
console.log("Passed:", passed);

for (const mark of marks) {
    console.log(mark);
}


// TASK 9: 2D Array
// Prediction: Student totals 240, 220, 275.
// Highest mark is 95 at row 2, column 0.

console.log("TASK 9");

const scores = [
    [80, 90, 70],
    [60, 75, 85],
    [95, 88, 92]
];

for (let row = 0; row < scores.length; row++) {
    console.log(scores[row]);
}

for (let row = 0; row < scores.length; row++) {

    let total = 0;

    for (let col = 0; col < scores[row].length; col++) {
        total += scores[row][col];
    }

    console.log("Student", row + 1, "Total:", total);
}

for (let col = 0; col < scores[0].length; col++) {

    let total = 0;

    for (let row = 0; row < scores.length; row++) {
        total += scores[row][col];
    }

    console.log("Subject", col + 1, "Average:", total / scores.length);
}

let highestMark = scores[0][0];
let highestRow = 0;
let highestCol = 0;

for (let row = 0; row < scores.length; row++) {

    for (let col = 0; col < scores[row].length; col++) {

        if (scores[row][col] > highestMark) {
            highestMark = scores[row][col];
            highestRow = row;
            highestCol = col;
        }
    }
}

console.log("Highest:", highestMark);
console.log("Row:", highestRow);
console.log("Column:", highestCol);


// TASK 10: Destructuring and Swap
// Prediction: first 1, second 2, rest [3, 4, 5].
// Swapping changes x to 2 and y to 1.

console.log("TASK 10");

const [first, second, ...rest] = [1, 2, 3, 4, 5];

console.log(first);
console.log(second);
console.log(rest);

let x = 1;
let y = 2;

[x, y] = [y, x];

console.log(x, y);
