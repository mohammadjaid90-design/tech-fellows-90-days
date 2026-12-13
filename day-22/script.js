
console.log("===== DAY 22: JAVASCRIPT OBJECTS =====");

// TASK 1: Create an object
// Prediction: Properties will print their values and typeof will print object.

const student = {
    name: "Asha",
    age: 20,
    city: "Pune",
    isStudent: true,
    skills: ["HTML", "CSS", "JavaScript"],
    address: {
        city: "Pune",
        pincode: 396191
    }
};

console.log(student.name);
console.log(student.age);
console.log(student.city);
console.log(student.isStudent);
console.log(student.skills);
console.log(student.address);
console.log(student);
console.log(typeof student);


// TASK 2: Bracket notation
// Prediction: student[key] will print age.
// student.key will print undefined.

console.log(student["name"]);

const key = "age";

console.log(student[key]);
console.log(student.key);

student["favourite color"] = "Black";

console.log(student["favourite color"]);
console.log(student.email);


// TASK 3: Add, change and delete
// Prediction: Email will be added, age changed, city deleted.

student.email = "asha@example.com";
console.log(student);

student.age = 21;
console.log(student);

delete student.city;
console.log(student);

console.log("email" in student);
console.log(Object.hasOwn(student, "city"));

// Error test:
// student = {};
// TypeError: Assignment to constant variable.


// TASK 4: Nested data and optional chaining
// Prediction: City and second skill will print.
// Accessing job.title directly will cause an error.

console.log(student.address.city);
console.log(student.skills[1]);

// Error test:
// console.log(student.job.title);
// TypeError: Cannot read properties of undefined (reading 'title')

console.log(student.job?.title);
console.log(student.job?.title ?? "Unknown");


// TASK 5: Keys, values and entries
// Prediction: Keys, values and entries will print.
// Product will have 4 properties.

const product = {
    name: "Laptop",
    price: 55000,
    stock: 12,
    category: "Electronics"
};

console.log(Object.keys(product));
console.log(Object.values(product));
console.log(Object.entries(product));

console.log("Property count:", Object.keys(product).length);

for (const key in product) {
    console.log(key, product[key]);
}

let result = "";

for (const [key, value] of Object.entries(product)) {
    result += `${key}: ${value} | `;
}

console.log(result);


// TASK 6: Array of objects
// Prediction: Four students will print.
// Push adds one student and splice removes Ravi.

const students = [
    { name: "Asha", marks: 85 },
    { name: "Ravi", marks: 70 },
    { name: "Meena", marks: 95 },
    { name: "Karan", marks: 60 }
];

console.table(students);

for (const studentRecord of students) {
    console.log(studentRecord.name);
}

let highest = students[0];

for (const studentRecord of students) {
    if (studentRecord.marks > highest.marks) {
        highest = studentRecord;
    }
}

console.log("Highest marks:", highest);

students.push({ name: "Sara", marks: 80 });
console.table(students);

const index = students.findIndex(
    studentRecord => studentRecord.name === "Ravi"
);

if (index !== -1) {
    students.splice(index, 1);
}

console.table(students);


// TASK 7: Sorting objects
// Prediction: Copies will sort, but original students order will not change.

const marksSorted = [...students];

marksSorted.sort((a, b) => b.marks - a.marks);

console.log("Marks high to low:");
console.table(marksSorted);

const nameSorted = [...students];

nameSorted.sort((a, b) => a.name.localeCompare(b.name));

console.log("Names A to Z:");
console.table(nameSorted);

console.log("Original array:");
console.table(students);


// TASK 8: Copying and merging
// Prediction: a will also change because b refers to the same object.

const a = { x: 1 };
const b = a;

b.x = 2;

console.log(a);

// Prediction: Spread copy is a separate shallow copy.

const copyA = { ...a };

copyA.x = 5;

console.log(copyA);
console.log(a);

// Prediction: Theme will be dark and fontSize will remain 16.

const defaults = {
    theme: "light",
    fontSize: 16
};

const merged = {
    ...defaults,
    theme: "dark"
};

console.log(merged);

// Prediction: New student object will have age increased by 1.

const olderStudent = {
    ...student,
    age: student.age + 1
};

console.log(olderStudent);

// Prediction: Shallow copy shares the nested address object.

const copy = { ...student };

copy.address.city = "Mumbai";

console.log("Original address:", student.address.city);
console.log("Copy address:", copy.address.city);

// Fix: structuredClone creates a deep copy.
const deepCopy = structuredClone(student);

deepCopy.address.city = "Delhi";

console.log("Original after deep copy change:", student.address.city);
console.log("Deep copy address:", deepCopy.address.city);


// TASK 9: JSON
// Prediction: stringify converts object to JSON text.

const jsonText = JSON.stringify(student);

console.log(jsonText);

const formattedJSON = JSON.stringify(student, null, 2);

console.log(formattedJSON);

// Prediction: parse will convert JSON text back to an object.

const restoredStudent = JSON.parse(jsonText);

console.log(restoredStudent.name);

// Error test:
// JSON.parse("{'a': 1}");
// SyntaxError: Expected property name or '}' in JSON at position 1

// Prediction: Undefined property will not appear in JSON text.

student.extra = undefined;

console.log(JSON.stringify(student));


// TASK 10: Word counter
// Prediction: apple = 3, banana = 2, mango = 1.
// Apple will be the most frequent word.

const text = "apple banana apple mango banana apple";

const words = text.split(" ");

const counts = {};

for (const word of words) {
    counts[word] = (counts[word] || 0) + 1;
}

console.log(counts);

let mostFrequent = "";
let highestCount = 0;

for (const word in counts) {
    if (counts[word] > highestCount) {
        highestCount = counts[word];
        mostFrequent = word;
    }
}

console.log("Most frequent word:", mostFrequent);
console.log("Count:", highestCount);


// TASK 11: Debug challenge
// Prediction: Corrected code will run without errors.

// Mistake 1: Semicolon after age replaced with comma.
const debugStudent = {
    name: "Asha",
    age: 20,
    skills: ["HTML", "CSS"],
    address: { city: "Pune" }
};

// Mistake 2: name is a property, not a function.
console.log(debugStudent.name);

// Mistake 3: JavaScript property names are case-sensitive.
console.log(debugStudent.age);

// Mistake 4: Use bracket notation with key variable.
const debugKey = "city";
console.log(debugStudent.address[debugKey]);

// Mistake 5: job does not exist, so use optional chaining.
console.log(debugStudent.job?.title);

// Mistake 6: Spread makes a shallow copy.
const debugCopy = { ...debugStudent };

debugCopy.name = "Ravi";

console.log(debugStudent.name);
console.log(debugCopy.name);

// Mistake 7: Objects compare by reference.
// Compare the name property instead.
if (debugStudent.name === "Ravi") {
    console.log("same");
}

console.log("===== DAY 22 COMPLETED =====");
