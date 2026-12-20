// DAY 25: Web Storage, Errors, Dates, Timers and Forms

// Reusable JSON helper functions (Task 4)

function loadJSON(key, fallback) {
    try {
        const savedText = localStorage.getItem(key);

        return savedText === null
            ? fallback
            : JSON.parse(savedText);

    } catch (error) {
        console.warn("Could not read:", error.message);
        return fallback;
    }
}

function saveJSON(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;

    } catch (error) {
        console.warn("Could not save:", error.message);
        return false;
    }
}


// TASK 1: localStorage Basics

localStorage.setItem("name", "Jaid");

const savedName = localStorage.getItem("name");

document.querySelector("#welcome").textContent =
    savedName === null
        ? "Hello, stranger"
        : "Welcome back, " + savedName;

console.log(localStorage.getItem("notFound"));

document.querySelector("#forget").addEventListener("click", () => {

    localStorage.removeItem("name");

    document.querySelector("#welcome").textContent =
        "Hello, stranger";

});


// TASK 2: Storage Holds Text

localStorage.setItem("count", 5);

localStorage.setItem("dark", false);

const countText = localStorage.getItem("count");

const darkText = localStorage.getItem("dark");

console.log(typeof countText);

console.log(typeof darkText);

// Wrong check

if (localStorage.getItem("dark")) {
    console.log("Dark mode on - Wrong result");
}

// Correct check

if (localStorage.getItem("dark") === "true") {
    console.log("Dark mode on");
}

// Convert string into number

const nextCount =
    Number(localStorage.getItem("count")) + 1;

console.log(nextCount);


// TASK 3: JSON Objects and Arrays

const user = {
    name: "Jaid",
    skills: ["HTML", "CSS"]
};

const fruits = ["Apple", "Mango", "Banana"];

// Wrong way

localStorage.setItem("userWrong", user);

console.log(localStorage.getItem("userWrong"));

// Correct way

localStorage.setItem("user", JSON.stringify(user));

localStorage.setItem("fruits", JSON.stringify(fruits));

const savedUser = JSON.parse(localStorage.getItem("user"));

const savedFruits = JSON.parse(localStorage.getItem("fruits"));

savedUser.name = "Mohammad Jaid";

localStorage.setItem("user", JSON.stringify(savedUser));

console.log(savedUser);

console.log(savedFruits);


// TASK 4: try / catch and Helpers

try {

    JSON.parse("{oops");

} catch (error) {

    console.log(error.name);

    console.log(error.message);

}

console.log(loadJSON("testData", []));


// TASK 5: localStorage vs sessionStorage

let clickCount =
    Number(localStorage.getItem("clickCount")) || 0;

let sessionVisits =
    Number(sessionStorage.getItem("sessionVisits")) || 0;

const clickOutput = document.querySelector("#click-count");

const sessionOutput = document.querySelector("#session-count");

function showCounters() {

    clickOutput.textContent = clickCount;

    sessionOutput.textContent = sessionVisits;

}

document.querySelector("#count-click").addEventListener("click", () => {

    clickCount++;

    localStorage.setItem("clickCount", clickCount);

    showCounters();

});

document.querySelector("#reset-click").addEventListener("click", () => {

    clickCount = 0;

    localStorage.setItem("clickCount", clickCount);

    showCounters();

});

sessionVisits++;

sessionStorage.setItem("sessionVisits", sessionVisits);

showCounters();


// TASK 6: Theme Persistence

const themeButton = document.querySelector("#theme-button");

let theme = localStorage.getItem("theme") ??

    (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light");

function applyTheme() {

    document.body.classList.toggle("dark", theme === "dark");

    themeButton.textContent =
        theme === "dark"
            ? "Switch to light mode"
            : "Switch to dark mode";

}

themeButton.addEventListener("click", () => {

    theme = theme === "dark" ? "light" : "dark";

    localStorage.setItem("theme", theme);

    applyTheme();

});

applyTheme();


// TASK 7: To-do App with State, Save and Render

const TODO_KEY = "day25.todos";

const todoForm = document.querySelector("#todo-form");

const todoInput = document.querySelector("#todo-input");

const todoList = document.querySelector("#todo-list");

const itemsLeft = document.querySelector("#items-left");

let currentFilter = "all";

let todos = loadJSON(TODO_KEY, []);

if (!Array.isArray(todos)) {
    todos = [];
}

function render() {

    todoList.textContent = "";

    const visibleTodos = todos.filter((todo) => {

        if (currentFilter === "active") {
            return !todo.done;
        }

        if (currentFilter === "done") {
            return todo.done;
        }

        return true;

    });

    visibleTodos.forEach((todo) => {

        const li = document.createElement("li");

        li.dataset.id = todo.id;

        const text = document.createElement("span");

        text.textContent = todo.text;

        text.classList.toggle("done", todo.done);

        const deleteButton = document.createElement("button");

        deleteButton.type = "button";

        deleteButton.className = "delete";

        deleteButton.textContent = "Delete";

        li.append(text, " ", deleteButton);

        todoList.append(li);

    });

    const left = todos.filter((todo) => !todo.done).length;

    itemsLeft.textContent = `${left} items left`;

}

function updateTodos() {

    saveJSON(TODO_KEY, todos);

    render();

}

todoForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const text = todoInput.value.trim();

    if (text === "") return;

    todos.push({

        id: Date.now(),

        text: text,

        done: false

    });

    todoInput.value = "";

    updateTodos();

});

todoList.addEventListener("click", (event) => {

    const li = event.target.closest("li");

    if (!li) return;

    const id = Number(li.dataset.id);

    if (event.target.closest(".delete")) {

        todos = todos.filter((todo) => todo.id !== id);

    } else {

        const todo = todos.find((item) => item.id === id);

        if (todo) {
            todo.done = !todo.done;
        }

    }

    updateTodos();

});

document.querySelector("#clear-completed").addEventListener("click", () => {

    todos = todos.filter((todo) => !todo.done);

    updateTodos();

});

document.querySelectorAll("[data-filter]").forEach((button) => {

    button.addEventListener("click", () => {

        currentFilter = button.dataset.filter;

        render();

    });

});

render();


// TASK 8: Dates

const now = new Date();

const weekdays = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
];

console.log("Year:", now.getFullYear());

console.log("Month:", now.getMonth() + 1);

console.log("Day:", now.getDate());

console.log("Weekday:", weekdays[now.getDay()]);

console.log("Time:", now.toLocaleTimeString("en-IN"));

console.log(
    now.toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    })
);

// Days left until 31 December

const yearEnd = new Date(now.getFullYear(), 11, 31);

const daysLeft = Math.ceil(
    (yearEnd - now) / (1000 * 60 * 60 * 24)
);

console.log("Days left:", daysLeft);

// Calculate age

const birthday = new Date(2005, 2, 18);

let age = now.getFullYear() - birthday.getFullYear();

if (
    now.getMonth() < birthday.getMonth() ||
    (
        now.getMonth() === birthday.getMonth() &&
        now.getDate() < birthday.getDate()
    )
) {
    age--;
}

console.log("Age:", age);

// Date after 30 days

const after30Days = new Date();

after30Days.setDate(after30Days.getDate() + 30);

console.log("After 30 days:", after30Days);

// Month 12 means January of next year

const testDate = new Date(2026, 12, 25);

console.log(testDate);

console.log(testDate.getMonth());


// TASK 9: Timers

const clock = document.querySelector("#clock");

function updateClock() {

    clock.textContent = new Date().toLocaleTimeString("en-IN");

}

updateClock();

setInterval(updateClock, 1000);


// Copied message

let copiedTimer;

const copiedMessage = document.querySelector("#copied-message");

document.querySelector("#copy-button").addEventListener("click", () => {

    copiedMessage.textContent = "Copied!";

    clearTimeout(copiedTimer);

    copiedTimer = setTimeout(() => {

        copiedMessage.textContent = "";

    }, 2000);

});


// Countdown

let countdownTimer = null;

let seconds = 10;

const countdownDisplay = document.querySelector("#countdown");

document.querySelector("#start-countdown").addEventListener("click", () => {

    if (countdownTimer !== null) return;

    if (seconds <= 0) {
        seconds = 10;
    }

    countdownDisplay.textContent = seconds;

    countdownTimer = setInterval(() => {

        seconds--;

        countdownDisplay.textContent = seconds;

        if (seconds === 0) {

            clearInterval(countdownTimer);

            countdownTimer = null;

        }

    }, 1000);

});

document.querySelector("#stop-countdown").addEventListener("click", () => {

    clearInterval(countdownTimer);

    countdownTimer = null;

});


// TASK 10: FormData

const studentForm = document.querySelector("#student-form");

const formSummary = document.querySelector("#form-summary");

const savedSubmissions = document.querySelector("#saved-submissions");

let submissions = loadJSON("day25.submissions", []);

if (!Array.isArray(submissions)) {
    submissions = [];
}

function showSubmissions() {

    savedSubmissions.textContent = "";

    submissions.forEach((item, index) => {

        const p = document.createElement("p");

        p.textContent =
            `${index + 1}. ${item.name} | ${item.email} | ${item.course}`;

        savedSubmissions.append(p);

    });

}

studentForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const data = new FormData(studentForm);

    const values = Object.fromEntries(data);

    const skills = data.getAll("skills");

    console.log(values);

    console.log(skills);

    const submission = {
        ...values,
        skills
    };

    formSummary.textContent =
        `Name: ${values.name}; Email: ${values.email}; ` +
        `Gender: ${values.gender}; Skills: ${skills.join(", ")}; ` +
        `Course: ${values.course}`;

    submissions.push(submission);

    saveJSON("day25.submissions", submissions);

    showSubmissions();

});

showSubmissions();


// TASK 11: Custom Validation

const passwordInput = document.querySelector("#password");

const passwordError = document.querySelector("#password-error");

passwordInput.addEventListener("input", () => {

    if (passwordInput.validity.valueMissing) {

        passwordInput.setCustomValidity("Please enter a password.");

    } else if (passwordInput.validity.tooShort) {

        passwordInput.setCustomValidity("Use at least 8 characters.");

    } else if (!/\d/.test(passwordInput.value)) {

        passwordInput.setCustomValidity("Add at least one number.");

    } else {

        passwordInput.setCustomValidity("");

    }

    passwordError.textContent = passwordInput.validationMessage;

});


// TASK 12: Debug Challenge

// Mistake 1: Object must be converted into JSON text.

const debugUser = {
    name: "Asha",
    age: 20
};

localStorage.setItem("debug.user", JSON.stringify(debugUser));

// Mistake 2: JSON requires double-quoted property names and strings.

const debugSettings = JSON.parse('{ "theme": "dark" }');

// Mistake 3: localStorage values are strings.

localStorage.setItem("debug.dark", "false");

// Mistake 4: Compare with "true", not just truthiness.

const debugDark = localStorage.getItem("debug.dark");

if (debugDark === "true") {

    document.body.classList.add("dark");

}

// Mistake 5: Convert stored text to number.

localStorage.setItem("debug.count", 5);

const debugCount =
    Number(localStorage.getItem("debug.count")) + 1;

console.log(debugCount);

// Mistake 6: December is month index 11.

const debugDate = new Date(2026, 11, 25);

console.log(debugDate.getMonth());

// Mistake 7: Missing key returns null.

const saved = localStorage.getItem("missing");

console.log(saved === null ? 0 : saved.length);

// Clear interval to stop repeated execution.

const tickId = setInterval(() => {

    console.log("tick");

}, 1000);

clearInterval(tickId);