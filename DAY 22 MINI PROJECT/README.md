# Day 22 Mini Project - Student Marks Manager v2 (Objects)

## Project path
`js-practice/day-22-marks-manager-v2/`

## Overview
This project rebuilds the Day 21 Student Marks Manager using an array of student objects.
Each student has a nested `marks` object and computed properties: `total`, `percentage`,
`grade` and `passed`. There are no parallel arrays.

## Files
- `index.html` - page setup and JavaScript link using `defer`.
- `script.js` - complete menu-driven Student Marks Manager v2.
- `README.md` - project guide, tests and Day 21/Day 22 comparison.

## Menu options
1. Add student
2. Show all (`console.table`)
3. Class statistics
4. Search (JSON output)
5. Update marks
6. Remove student
7. Ranking (sorts a copy)
8. Export JSON and test restoration
9. Exit

## JavaScript concepts used
Array of objects, nested objects, dot notation, bracket notation, `Object.keys`,
`Object.values`, `Object.entries`, `for...in`, spread syntax, `console.table`,
`JSON.stringify`, `JSON.parse`, `findIndex`, `some`, `every`, `sort` and `splice`.

## How to run
1. Open `index.html` in a browser.
2. Press F12 and select the Console tab.
3. Follow the menu prompts.
4. Choose option 2 for the table, option 3 for statistics, option 7 for ranking,
   and option 8 to view the exported JSON.

## Expected starting-data results
- Class average percentage: 71.13
- Highest scorer: Meena (91.33%); lowest scorer: Karan (41.67%)
- Students above class average: 3 (Asha, Meena, Sara)
- Students passed: 4
- Subject averages: maths 69.40, science 72.60, english 71.40
- Subject toppers: maths Asha (92), science Meena (95), english Meena (91)
- Ranking: Meena 91.33, Asha 85.00, Sara 73.33, Ravi 64.33, Karan 41.67

## Day 21 arrays vs Day 22 objects - written comparison
Day 21 stored student names and marks in two separate, parallel arrays.
The same student's name and marks had to stay at matching indexes in both arrays.
Adding or removing a student meant changing both arrays, so it was easy to make a mismatch.
Day 22 stores each student's name and nested marks together in one object.
This makes each student's data easier to read and keeps the related values together.
Computed properties such as total, percentage, grade and passed can be added to that object.
Searching and updating are clearer because the code works with a student record by name.
Objects also make JSON export and restore straightforward.
The object approach is more readable, although recalculating computed properties after an update
and writing object-handling code can still require extra steps.

## Test cases
The PDF's nine test cases and expected results are recorded in the comment block at the bottom
of `script.js`.

## Submission screenshots
Capture real browser Console screenshots for:
- `console.table` output (menu option 2)
- Class statistics (menu option 3)
- Exported JSON and restore check (menu option 8)

These screenshots must come from running this project; sample or fabricated screenshots are
not included in this ZIP.
