# Quiz Master — Day 23 JavaScript Foundations Weekly Assignment

**Folder:** `projects/js-quiz-master/`  
**Runtime:** Browser Console using `prompt()`, `alert()` and `confirm()`.

## Overview

Quiz Master is an interactive console quiz demonstrating JavaScript foundations from Days 17–23:
variables, types, operators, strings, conditionals, loops, arrays, objects, JSON, functions,
scope, array methods, testing and debugging.

## How to run

1. Open `index.html` in a browser.
2. Press **F12** and select **Console**.
3. Enter a player name, select a category and choose the number of questions.
4. Answer with A, B, C or D. Press Cancel to stop the current round.
5. Choose whether to play again. The final summary and JSON appear in the Console.

## Features

- 12 questions: 4 JavaScript, 4 HTML/CSS and 4 General.
- Category selection or All; choose any valid question count.
- Fisher–Yates shuffle on a copy; no repeated question in one round.
- Case-insensitive A–D input, validation, Cancel support and instant feedback.
- Correct-answer points and a +5 bonus for every 3 consecutive correct answers.
- Score percentage excludes bonus; grade ladder A+, A, B, C, D, F.
- Wrong-answer report, category breakdown and session leaderboard.
- JSON export and JSON.parse restoration check.
- `runTests()` executes before the quiz and passes silently.

## Scoring rules

Correct answer earns the question's points; wrong answer earns 0.
Every three consecutive correct answers add 5 bonus points and reset the streak.
Percentage is base score / maximum selected-question points × 100; streak bonus is excluded.
Grades: 90+ A+, 80+ A, 70+ B, 60+ C, 50+ D, below 50 F.

## Test cases — expected results

| # | Test | Actual result to verify when running |
|---|---|---|
| 1 | All answers correct, 4 questions | Full base points; after 3 consecutive correct answers, +5 bonus; grade depends on selected questions' base-point mix (A+ when base percentage is 90+). |
| 2 | All answers wrong | Score 0, grade F, every answered question appears in wrong answers. |
| 3 | Exactly 50% | Grade D and pass message. |
| 4 | `c` and ` C ` | Both are accepted as option C. |
| 5 | `Z`, `0`, empty | Alert appears; same question is asked again; no answer record is added. |
| 6 | Cancel during quiz | Quiz stops safely and prints a partial result if at least one answer was given. |
| 7 | Count `0`, `-1`, `abc`, or above available | Rejected and requested again. |
| 8 | Play two rounds | Both rounds appear in leaderboard, sorted by percentage; original session order is unchanged. |
| 9 | No repeated question | Printed question IDs are unique within each round. |

**Note:** Run each scenario yourself and replace/annotate this table with your observed result before submission, as the assignment asks for actual results. `runTests()` also checks boundaries and pure helper functions.

## Concept Coverage Table

| Concept | Tag | Where used |
|---|---|---|
| `const`, `let`, rule constants | V | Top-level constants; `playRound`, `main` use `let` for changing streak, bonus, loop variables and round number. |
| Four data types and `Number()` | V | `askQuestionCount()` converts prompt text; strings, numbers, booleans, arrays and objects are used. |
| Arithmetic and assignment operators | V | `calculatePercentage()`, `calculateScore()`, `playRound()` use `/`, `*`, `+=`, `%`. |
| `trim`, `toLowerCase`, capitalization | S | `cleanName()`, `askCategory()`, `parseAnswer()`. |
| Template literals and padding/repeat | S | Output functions use template literals; `formatLine()` uses `padEnd`/`padStart`; `playRound()` uses `repeat`. |
| if / else if / else validation | C | `askName()`, `askQuestionCount()`, `askAnswer()`, `getGrade()`. |
| switch | C | `askCategory()` and `getResultMessage()`. |
| Ternary and `&&` / `||` | C | `printFeedback()`, `buildAnswerRecord()` ternary; `askQuestionCount()` validation uses `||`; streak check uses `&&`. |
| for loop over questions | L | `playRound()` iterates through selected questions. |
| while, continue, break | L | Input functions re-ask; invalid input uses `continue`; Cancel in `playRound()` uses `break`. |
| Shuffle swap and slice on copy | A | `shuffle()` uses Fisher–Yates swap; `selectQuestions()` uses `.slice()`. |
| push, spread copy, sorted copy | A | `playRound()` uses `answerRecords.push`; `shuffle()` and `buildLeaderboard()` use spread copies. |
| Array of objects with nested arrays | O | `questions` objects contain `options`; results contain answer and category arrays. |
| Object.entries / object counter | O | `buildCategoryBreakdown()` builds `byCategory` and returns `Object.entries()`. |
| JSON.stringify / JSON.parse | O | `printFinalSummary()` exports JSON and verifies restored round count. |
| 10+ functions with parameters and return | F | `cleanName`, `shuffle`, `selectQuestions`, `calculatePoints`, `getGrade`, `buildResult`, etc. |
| Default parameter and arrow functions | F | `getQuestionsForCategory(category, bank = questions)`; arrow helpers throughout. |
| filter, map, find, reduce, some/every | F | `getWrongAnswers()`, `formatLeaderboard()`, `getWrongAnswers().find()`, `calculateScore()`, category logic. |
| Pure functions, no accidental globals | F | Calculation/data helpers do not prompt, print or mutate global data; only `sessionResults` is global mutable session state. |
| `runTests()` with 10+ asserts | T | `runTests()` contains boundary and helper checks; called before `main()`. |
| Test cases with actual results | T | Test table above; run and confirm each scenario before final submission. |
| Two bugs explained | T | See debugging notes below. |

## Debugging notes — bugs caught and fixed

These are concrete development issues documented with the correction. If your own debugging experience differs, edit this section to describe what you personally observed.

### Bug 1: Original question list was being shuffled in place

- **Wrong approach:** `questions.sort(() => Math.random() - 0.5)`.
- **Problem:** It changes the original question bank and is not a reliable Fisher–Yates shuffle.
- **Cause:** The array was sorted directly instead of shuffling a copy.
- **Fixed approach:** `const copy = [...items]`, then Fisher–Yates swaps `[copy[i], copy[j]] = [copy[j], copy[i]]`.

### Bug 2: Lowercase answers were rejected

- **Wrong approach:** `if (input === "A" || input === "B" ...)`.
- **Problem:** A valid lowercase answer such as `c` was treated as invalid.
- **Cause:** The input was not trimmed and normalized before validation.
- **Fixed approach:** `const letter = value.trim().toUpperCase()` followed by an A–D check.

## Known limitations

- Data is stored only for the current browser session; it is not saved to a database or localStorage.
- The quiz is intentionally prompt/alert/Console based; it does not have a graphical quiz interface.
- Cancel ends the current round; only rounds with at least one submitted answer are saved.

## Screenshots to capture for submission

Capture real screenshots from your own browser:
1. A full quiz round in the Console.
2. The result report with wrong answers/category breakdown and leaderboard.
3. A clean `runTests()` run (no assertion failures).

Suggested filenames: `full-quiz-round.png`, `result-leaderboard.png`, `run-tests.png`.
Do not submit placeholder or fabricated screenshots.

## 100-word reflection (edit to match your experience)

The hardest part of this assignment was connecting all the JavaScript concepts into one complete program. I had to plan the question objects, shuffle questions without changing the original array, and validate every prompt carefully. Tracking consecutive correct answers and applying the streak bonus also required attention because the bonus must not affect the percentage. Separating input, calculation and output into functions made the code easier to understand and test. The `runTests()` function helped check important boundaries before starting the quiz. I also learned how JSON can store a complete session report and restore it as JavaScript data.

## Suggested meaningful GitHub commits

1. `Create Quiz Master project structure`
2. `Add quiz question bank and categories`
3. `Add input validation and player setup`
4. `Implement Fisher-Yates question shuffle`
5. `Add answer checking and scoring`
6. `Implement streak bonus and grade calculation`
7. `Add wrong answer and category reports`
8. `Add session leaderboard and JSON export`
9. `Add pure function tests with console.assert`
10. `Document concept coverage and debugging notes`
11. `Add Quiz Master submission screenshots`
