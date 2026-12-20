# Day 23 Mini Project - Student Marks Manager v3 (Functions)

## Project path
`js-practice/day-23-marks-manager-v3/`

## Overview
This project refactors the Day 22 Student Marks Manager into small functions.
Calculation, user input and console output are kept separate. Array methods are used
for searching, validation, statistics, table rows and ranking.

## Files
- `index.html` - page setup and JavaScript connection using `defer`.
- `script.js` - complete Student Marks Manager v3.
- `README.md` - project guide and expected results.

## Menu actions
1. Add student
2. Show all (`console.table`)
3. Statistics
4. Search
5. Update marks
6. Remove student
7. Ranking
8. Export JSON
9. Exit

## Required functions
- Calculations: `calculateTotal`, `calculatePercentage`, `getGrade`, `hasPassed`,
  `buildStudent`, `isValidMark`, `findIndexByName`, `getStatistics`, `rankStudents`.
- Input: `askName`, `askMark`, `askSubject`, `askMenuChoice`.
- Output: `printStudentTable`, `printStatistics`, `printRanking`, `printStudentJson`.
- Tests: `runTests` uses `console.assert` and is called before the menu.

## Array methods used
`reduce`, `map`, `filter`, `findIndex`, `some`, `every`, `forEach` and `sort`
(on a copied array).

## New features from the PDF
1. Grade distribution: built with `reduce`.
2. Students needing help: uses `filter`, `map` and `join(", ")`.

## How to run
1. Open `index.html` in a browser.
2. Press F12 and open the Console tab.
3. The `runTests()` assertions execute first. Passing tests are silent.
4. Use the prompt menu to try the nine menu actions.

## Expected starting-data results
- Class average: 71.13
- Highest: Meena (91.33%); lowest: Karan (41.67%)
- Above average: 3 (Asha, Meena, Sara); passed: 4
- Subject averages: maths 69.40, science 72.60, english 71.40
- Subject toppers: maths Asha (92), science Meena (95), english Meena (91)
- Ranking: Meena, Asha, Sara, Ravi, Karan
- Grade distribution: A+: 1, A: 1, B: 1, C: 1, E: 1
- Students needing help: Karan

## Test coverage
`runTests()` checks total, percentage, all requested grade boundaries (100, 90, 89.99,
80, 79.99, 70, 60, 50, 40, 39.99), pass boundaries, a mark of 34, mark validation,
case-insensitive search, empty statistics and ranking order preservation.

## Submission screenshot
The PDF asks for a Console screenshot showing the statistics and a clean `runTests()` run.
Run the project and capture your own actual browser Console screenshot. No fabricated
screenshot is included in this ZIP.
