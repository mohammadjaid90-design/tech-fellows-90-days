"use strict";

// [V1] Rule constants: const by default; let is used only for changing values.
const STREAK_BONUS = 5;
const STREAK_LENGTH = 3;
const PASS_PERCENTAGE = 50;
const CATEGORIES = ["JavaScript", "HTML/CSS", "General"];

// [A1/O1] At least 12 question objects, four in each category.
// Each question contains an array of options and an answer index.
const questions = [
    { id: 1, category: "JavaScript", text: "Which keyword declares a variable that cannot be reassigned?", options: ["var", "let", "const", "static"], answerIndex: 2, points: 10 },
    { id: 2, category: "JavaScript", text: "Which array method adds an item to the end?", options: ["pop", "shift", "push", "slice"], answerIndex: 2, points: 10 },
    { id: 3, category: "JavaScript", text: "What does === compare?", options: ["Values only", "Value and type", "Types only", "Variable names"], answerIndex: 1, points: 15 },
    { id: 4, category: "JavaScript", text: "Which method converts JSON text into a JavaScript value?", options: ["JSON.stringify", "JSON.parse", "JSON.convert", "JSON.read"], answerIndex: 1, points: 15 },

    { id: 5, category: "HTML/CSS", text: "Which HTML element creates a hyperlink?", options: ["<link>", "<a>", "<href>", "<url>"], answerIndex: 1, points: 10 },
    { id: 6, category: "HTML/CSS", text: "Which CSS property changes text color?", options: ["font-style", "background", "color", "text-size"], answerIndex: 2, points: 10 },
    { id: 7, category: "HTML/CSS", text: "Which HTML attribute provides alternative text for an image?", options: ["title", "src", "alt", "name"], answerIndex: 2, points: 15 },
    { id: 8, category: "HTML/CSS", text: "Which CSS layout system is one-dimensional?", options: ["Grid", "Flexbox", "Float", "Table"], answerIndex: 1, points: 15 },

    { id: 9, category: "General", text: "How many days are there in a leap year?", options: ["364", "365", "366", "367"], answerIndex: 2, points: 5 },
    { id: 10, category: "General", text: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Mercury"], answerIndex: 1, points: 5 },
    { id: 11, category: "General", text: "What is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answerIndex: 3, points: 20 },
    { id: 12, category: "General", text: "Which instrument measures temperature?", options: ["Barometer", "Thermometer", "Compass", "Hygrometer"], answerIndex: 1, points: 20 }
];

// -------------------- PURE CALCULATION / DATA FUNCTIONS --------------------

/* Returns a clean, capitalized player name, or an empty string for invalid input. */
const cleanName = (value) => {
    if (typeof value !== "string") return "";
    const cleaned = value.trim().toLowerCase();
    if (cleaned === "") return "";
    return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
};

/* Fisher-Yates shuffle on a copy. The original question bank is never changed. */
function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

/* Returns a selected category's questions; "All" returns every question. */
function getQuestionsForCategory(category, bank = questions) {
    if (category === "All") return [...bank];
    return bank.filter(question => question.category === category);
}

/* Returns the requested number of shuffled questions without repeats. */
function selectQuestions(category, count, bank = questions) {
    const available = getQuestionsForCategory(category, bank);
    return shuffle(available).slice(0, count);
}

/* Validates an answer letter and returns its zero-based option index, or -1. */
function parseAnswer(value) {
    if (typeof value !== "string") return -1;
    const letter = value.trim().toUpperCase();
    if (!/^[A-D]$/.test(letter)) return -1;
    return letter.charCodeAt(0) - 65;
}

/* Returns points for one answer; wrong answers receive zero. */
function calculatePoints(question, chosenIndex) {
    return chosenIndex === question.answerIndex ? question.points : 0;
}

/* Calculates a percentage from earned and possible base points, excluding bonus. */
function calculatePercentage(score, maxPoints) {
    if (maxPoints <= 0) return 0;
    return Number(((score / maxPoints) * 100).toFixed(2));
}

/* Grade ladder required by the assignment. */
function getGrade(percentage) {
    if (percentage >= 90) return "A+";
    else if (percentage >= 80) return "A";
    else if (percentage >= 70) return "B";
    else if (percentage >= 60) return "C";
    else if (percentage >= PASS_PERCENTAGE) return "D";
    else return "F";
}

/* Returns a short pass/fail message using a switch statement. */
function getResultMessage(grade) {
    switch (grade) {
        case "A+":
        case "A":
        case "B":
        case "C":
        case "D":
            return "Great work — you passed!";
        case "F":
            return "Keep practising — you can improve!";
        default:
            return "Quiz completed.";
    }
}

/* Creates an answer record. Objects keep the question and answer details together. */
function buildAnswerRecord(question, chosenIndex) {
    const correct = chosenIndex === question.answerIndex;
    return {
        questionId: question.id,
        category: question.category,
        chosen: chosenIndex,
        correct,
        points: correct ? question.points : 0,
        correctIndex: question.answerIndex
    };
}

/* Reduces answer records into earned points. */
function calculateScore(answerRecords) {
    return answerRecords.reduce((total, record) => total + record.points, 0);
}

/* Builds category counts from answer records using an object counter and Object.entries. */
function buildCategoryBreakdown(answerRecords) {
    const byCategory = {};
    answerRecords.forEach(record => {
        byCategory[record.category] = (byCategory[record.category] || 0) + 1;
    });
    return Object.entries(byCategory).map(([category, attempted]) => ({
        category,
        attempted,
        correct: answerRecords.filter(
            record => record.category === category && record.correct
        ).length
    }));
}

/* Returns wrong-answer records; find() retrieves the original question for each record. */
function getWrongAnswers(answerRecords, bank = questions) {
    return answerRecords
        .filter(record => !record.correct)
        .map(record => {
            const question = bank.find(item => item.id === record.questionId);
            return {
                questionId: record.questionId,
                text: question ? question.text : "Question unavailable",
                chosen: record.chosen,
                correctIndex: record.correctIndex,
                options: question ? question.options : []
            };
        });
}

/* Returns a round result object with nested arrays and objects. */
function buildResult(player, category, selected, answerRecords, bonus) {
    const score = calculateScore(answerRecords);
    const maxPoints = selected.reduce((sum, question) => sum + question.points, 0);
    const percentage = calculatePercentage(score, maxPoints);
    const grade = getGrade(percentage);
    return {
        player,
        category,
        score,
        maxPoints,
        bonus,
        percentage,
        grade,
        passed: percentage >= PASS_PERCENTAGE,
        answers: [...answerRecords],
        wrongAnswers: getWrongAnswers(answerRecords),
        byCategory: buildCategoryBreakdown(answerRecords)
    };
}

/* Makes a formatted text line using padEnd and padStart. */
function formatLine(label, value, width = 18) {
    return `${label.padEnd(width, " ")}: ${String(value).padStart(3, " ")}`;
}

/* Sorts a copy of all round results; the original session history remains unchanged. */
function buildLeaderboard(rounds) {
    return [...rounds].sort((a, b) => {
        if (b.percentage !== a.percentage) return b.percentage - a.percentage;
        return b.score - a.score;
    });
}

/* Formats leaderboard rows as text. */
function formatLeaderboard(rounds) {
    return buildLeaderboard(rounds).map((round, index) =>
        `${String(index + 1).padStart(2, " ")}. ${round.player} ` +
        `${round.percentage.toFixed(2)}% (${round.grade})`
    );
}

/* Pure helper to check whether a count is valid for an available question set. */
function isValidQuestionCount(value, availableCount) {
    const number = Number(value);
    return String(value).trim() !== "" &&
        Number.isInteger(number) && number >= 1 && number <= availableCount;
}

/* Returns the maximum possible base points in a selected question list. */
function getMaximumPoints(selected) {
    return selected.reduce((total, question) => total + question.points, 0);
}

/* Creates the final JSON-safe session summary. */
function buildSessionSummary(rounds) {
    return {
        roundsPlayed: rounds.length,
        players: rounds.map(round => round.player),
        bestRound: buildLeaderboard(rounds)[0] || null,
        rounds: [...rounds]
    };
}

// -------------------- INPUT FUNCTIONS --------------------

/* Ask for a non-empty name; Cancel returns null and ends the session. */
function askName() {
    while (true) {
        const input = prompt("Welcome to Quiz Master!\nEnter your name:");
        if (input === null) return null;
        const name = cleanName(input);
        if (name === "") {
            alert("Name cannot be empty. Please enter your name.");
            continue;
        } else {
            return name;
        }
    }
}

/* Category menu uses switch as required. */
function askCategory() {
    while (true) {
        const input = prompt(
            "Choose a category:\n1. JavaScript\n2. HTML/CSS\n3. General\n4. All"
        );
        if (input === null) return null;
        const choice = input.trim().toLowerCase();

        switch (choice) {
            case "1":
            case "javascript":
                return "JavaScript";
            case "2":
            case "html/css":
            case "html":
                return "HTML/CSS";
            case "3":
            case "general":
                return "General";
            case "4":
            case "all":
                return "All";
            default:
                alert("Invalid category. Choose 1, 2, 3 or 4.");
        }
    }
}

/* Ask how many questions; Number() conversion and all invalid cases are checked. */
function askQuestionCount(availableCount) {
    while (true) {
        const input = prompt(`How many questions? Enter 1 to ${availableCount}:`);
        if (input === null) return null;
        const count = Number(input.trim());
        if (input.trim() === "" || !Number.isInteger(count) ||
            count < 1 || count > availableCount) {
            alert(`Invalid count. Enter a whole number from 1 to ${availableCount}.`);
            continue;
        } else {
            return count;
        }
    }
}

/* Ask for A/B/C/D. Cancel breaks the quiz; invalid letters re-ask the same question. */
function askAnswer(question, questionNumber, totalQuestions) {
    while (true) {
        const optionLines = question.options
            .map((option, index) => `${String.fromCharCode(65 + index)}) ${option}`)
            .join("    ");
        const input = prompt(
            `Q${questionNumber}/${totalQuestions} [${question.points} pts]\n` +
            `${question.text}\n${optionLines}\n\nYour answer (A-D):`
        );

        if (input === null) return null;
        const chosenIndex = parseAnswer(input);

        if (chosenIndex === -1) {
            alert("Invalid answer. Enter A, B, C or D.");
            continue;
        } else {
            return chosenIndex;
        }
    }
}

// -------------------- DISPLAY FUNCTIONS --------------------

/* Prints one question and immediate feedback. */
function printFeedback(question, chosenIndex, streak, earned) {
    const correct = chosenIndex === question.answerIndex;
    const message = correct ? `Correct! +${earned}` : "Wrong answer.";
    console.log(
        `Your answer: ${String.fromCharCode(65 + chosenIndex)} -> ${message} ` +
        `(streak: ${streak})`
    );
}

/* Prints the result report, wrong answers and category breakdown. */
function printReport(result) {
    console.log(`\n========== RESULT: ${result.player} ==========`);
    console.log(formatLine("Score", `${result.score} / ${result.maxPoints}`));
    console.log(formatLine("Streak bonus", `+${result.bonus}`));
    console.log(formatLine("Percentage", `${result.percentage.toFixed(2)}%`));
    console.log(formatLine("Grade", result.grade));
    console.log(getResultMessage(result.grade));

    console.log("\nWrong answers:");
    if (result.wrongAnswers.length === 0) {
        console.log("  None — perfect round!");
    } else {
        result.wrongAnswers.forEach(wrong => {
            const chosenText = wrong.chosen === -1
                ? "Not answered"
                : `${String.fromCharCode(65 + wrong.chosen)}) ${wrong.options[wrong.chosen]}`;
            const correctText =
                `${String.fromCharCode(65 + wrong.correctIndex)}) ${wrong.options[wrong.correctIndex]}`;
            console.log(`  Q${wrong.questionId}: "${wrong.text}"`);
            console.log(`      You chose: ${chosenText} | Correct: ${correctText}`);
        });
    }

    console.log("\nBy category:");
    result.byCategory.forEach(item => {
        console.log(`  ${item.category}: ${item.correct}/${item.attempted} correct`);
    });
}

/* Prints all rounds in a sorted leaderboard. */
function printLeaderboard(rounds) {
    console.log("\n========== SESSION LEADERBOARD ==========");
    const lines = formatLeaderboard(rounds);
    if (lines.length === 0) console.log("No completed rounds.");
    else lines.forEach(line => console.log(line));
}

/* Prints a clean summary and JSON, then verifies JSON.parse restoration. */
function printFinalSummary(rounds) {
    console.log("\n========== FINAL SUMMARY ==========");
    console.log(`Rounds played: ${rounds.length}`);
    printLeaderboard(rounds);

    const summary = buildSessionSummary(rounds);
    const jsonText = JSON.stringify(summary, null, 2);
    console.log("\n========== RESULTS JSON ==========");
    console.log(jsonText);

    const restored = JSON.parse(jsonText);
    console.log(
        `JSON restore check: ${restored.rounds.length === rounds.length} ` +
        `(${restored.rounds.length} round(s) restored)`
    );
}

// -------------------- TESTS --------------------

/* 10+ console.assert checks for pure functions; passing tests are silent. */
function runTests() {
    console.assert(cleanName("  aSHA  ") === "Asha", "cleanName trims and capitalizes");
    console.assert(cleanName("   ") === "", "cleanName rejects empty name");
    console.assert(parseAnswer("c") === 2, "lowercase answer accepted");
    console.assert(parseAnswer(" C ") === 2, "spaced answer accepted");
    console.assert(parseAnswer("Z") === -1, "invalid answer rejected");
    console.assert(parseAnswer("0") === -1, "numeric answer rejected");
    console.assert(calculatePoints(questions[0], 2) === 10, "correct answer points");
    console.assert(calculatePoints(questions[0], 1) === 0, "wrong answer zero points");
    console.assert(calculatePercentage(20, 40) === 50, "percentage boundary");
    console.assert(calculatePercentage(0, 0) === 0, "zero max points boundary");
    console.assert(getGrade(90) === "A+", "grade 90 boundary");
    console.assert(getGrade(89.99) === "A", "grade below 90 boundary");
    console.assert(getGrade(80) === "A", "grade 80 boundary");
    console.assert(getGrade(70) === "B", "grade 70 boundary");
    console.assert(getGrade(60) === "C", "grade 60 boundary");
    console.assert(getGrade(50) === "D", "pass percentage boundary");
    console.assert(getGrade(49.99) === "F", "below pass boundary");
    console.assert(isValidQuestionCount("1", 4) === true, "minimum question count");
    console.assert(isValidQuestionCount("4", 4) === true, "maximum question count");
    console.assert(isValidQuestionCount("0", 4) === false, "zero question count rejected");
    console.assert(isValidQuestionCount("-1", 4) === false, "negative count rejected");
    console.assert(isValidQuestionCount("abc", 4) === false, "text count rejected");
    console.assert(isValidQuestionCount("5", 4) === false, "too many questions rejected");

    const sample = [
        { questionId: 1, category: "JavaScript", chosen: 2, correct: true, points: 10, correctIndex: 2 },
        { questionId: 2, category: "HTML/CSS", chosen: 0, correct: false, points: 0, correctIndex: 1 }
    ];
    console.assert(calculateScore(sample) === 10, "reduce score test");
    console.assert(getWrongAnswers(sample).length === 1, "filter wrong answer test");
    console.assert(buildCategoryBreakdown(sample).length === 2, "category breakdown test");

    const firstOrder = questions.map(question => question.id).join(",");
    const shuffled = shuffle(questions);
    console.assert(shuffled.length === questions.length, "shuffle keeps length");
    console.assert(new Set(shuffled.map(question => question.id)).size === questions.length,
        "shuffle has no duplicates");
    console.assert(questions.map(question => question.id).join(",") === firstOrder,
        "shuffle does not mutate original bank");

    const roundA = { player: "Asha", percentage: 70, score: 28 };
    const roundB = { player: "Ravi", percentage: 90, score: 36 };
    const originalRounds = [roundA, roundB];
    console.assert(buildLeaderboard(originalRounds)[0].player === "Ravi",
        "leaderboard sorted descending");
    console.assert(originalRounds[0].player === "Asha",
        "leaderboard does not mutate original rounds");
}

// -------------------- MAIN QUIZ FLOW --------------------

runTests(); // Tests execute first and pass silently.

const sessionResults = []; // [F2] Only global mutable session collection.

function playRound(player, roundNumber) {
    const category = askCategory();
    if (category === null) return false;

    const available = getQuestionsForCategory(category);
    const count = askQuestionCount(available.length);
    if (count === null) return false;

    const selected = selectQuestions(category, count);
    const answerRecords = [];
    let streak = 0;
    let bonus = 0;
    let cancelled = false;

    console.log("\n=== QUIZ MASTER ===");
    console.log(`Welcome, ${player}! Category: ${category} | Questions: ${count}`);
    console.log("-".repeat(44));
    console.log(`Question IDs this round: ${selected.map(question => question.id).join(", ")}`);

    for (let index = 0; index < selected.length; index++) {
        const question = selected[index];
        console.log(`\nQ${index + 1} [${question.points} pts] ${question.text}`);
        console.log(question.options.map((option, optionIndex) =>
            `${String.fromCharCode(65 + optionIndex)}) ${option}`
        ).join("   "));

        const chosenIndex = askAnswer(question, index + 1, selected.length);

        if (chosenIndex === null) {
            console.log("Quiz cancelled. Showing your partial result.");
            cancelled = true;
            break;
        }

        const record = buildAnswerRecord(question, chosenIndex);
        answerRecords.push(record); // [A2] Store each answer object with push.

        if (record.correct) {
            streak += 1;
            if (streak > 0 && streak % STREAK_LENGTH === 0) {
                bonus += STREAK_BONUS;
                console.log(`Streak bonus earned: +${STREAK_BONUS}!`);
                streak = 0;
            }
        } else {
            streak = 0;
        }

        const feedbackPoints = record.points;
        printFeedback(question, chosenIndex, streak, feedbackPoints);
    }

    if (answerRecords.length === 0) {
        console.log("No answers were submitted; no round was saved.");
        return !cancelled;
    }

    const result = buildResult(player, category, selected, answerRecords, bonus);
    // Percentage uses the maximum possible points for all selected questions,
    // including unanswered questions after Cancel, and excludes streak bonus.
    printReport(result);
    sessionResults.push(result);
    printLeaderboard(sessionResults);

    return !cancelled;
}

function main() {
    const player = askName();
    if (player === null) {
        console.log("Quiz Master closed before the quiz started.");
        printFinalSummary(sessionResults);
        return;
    }

    let playAgain;
    let roundNumber = 1;

    do {
        const completedOrCancelled = playRound(player, roundNumber);
        if (!completedOrCancelled) {
            console.log("This round ended early.");
            break;
        }
        roundNumber += 1;
        playAgain = confirm("Play again?");
    } while (playAgain === true);

    printFinalSummary(sessionResults);
}

main();
