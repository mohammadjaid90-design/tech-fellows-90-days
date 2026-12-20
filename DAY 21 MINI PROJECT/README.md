# Day 21 Mini Project - Student Marks Manager

## Project path
`js-practice/day-21-marks-manager/`

## Overview
A menu-driven console program that stores student names in a 1D array and their
Maths, Science and English marks in a matching 2D array.

## Files
- `index.html` - HTML page with `script.js` linked using `defer`.
- `script.js` - Student Marks Manager program.
- `README.md` - project information and run instructions.

## Starting data
- Asha: 92, 85, 78
- Ravi: 65, 70, 58
- Meena: 88, 95, 91
- Karan: 30, 45, 50
- Sara: 72, 68, 80

## Menu
1. Add student
2. Show all
3. Class statistics
4. Search
5. Remove student
6. Exit

## Features
- Uses 1D and 2D arrays, `push`, `splice`, `indexOf`, `includes`-style array checks.
- Validates names and marks; duplicate names are case-insensitive.
- Keeps `students` and `marks` arrays synchronized.
- Shows marks, total, percentage, grade and Pass/Fail.
- Calculates class average, highest/lowest scorers, above-average count, passed count,
  subject averages and subject toppers.
- Handles Cancel and empty student lists safely.

## How to run
1. Open `index.html` in a browser.
2. Press F12 and select the Console tab.
3. Follow the prompts to use the menu.

## Expected starting-data statistics (from the PDF)
- Class average: 71.13
- Highest / lowest: Meena (91.33%) / Karan (41.67%)
- Above class average: 3
- Passed: 4
- Subject averages: Maths 69.40, Science 72.60, English 71.40
- Subject toppers: Asha (Maths 92), Meena (Science 95), Meena (English 91)

## Test results
The PDF test cases and expected outcomes are documented in the comment block at the bottom
of `script.js`.

## Submission screenshots
The PDF asks for actual Console screenshots of **Show all** and **Class statistics**.
Run the project and capture these screenshots in your browser; screenshots are not
fabricated or included in this ZIP.
