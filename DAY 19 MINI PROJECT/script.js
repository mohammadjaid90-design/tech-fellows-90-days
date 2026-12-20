/*
 DAY 19 MINI PROJECT - PART A: GRADE CHECKER
*/
const PASS_MARK = 35;
const MIN_PERCENTAGE = 40;
let errors = "";

const nameInput = prompt("Enter student name:");
const mathsInput = prompt("Enter Maths marks (0-100):");
const scienceInput = prompt("Enter Science marks (0-100):");
const englishInput = prompt("Enter English marks (0-100):");
const attendanceInput = prompt("Enter attendance percentage (0-100):");

let studentName = "";
let maths = 0;
let science = 0;
let english = 0;
let attendance = 0;

if (nameInput === null || nameInput.trim() === "") {
  errors += "Student name is required.\n";
} else {
  studentName = nameInput.trim();
}

function validateMark(input, fieldName) {
  if (input === null || input.trim() === "" ||
      Number.isNaN(Number(input)) ||
      Number(input) < 0 || Number(input) > 100) {
    errors += `${fieldName} must be a number from 0 to 100.\n`;
    return null;
  }
  return Number(input);
}

const mathsValue = validateMark(mathsInput, "Maths marks");
const scienceValue = validateMark(scienceInput, "Science marks");
const englishValue = validateMark(englishInput, "English marks");
const attendanceValue = validateMark(attendanceInput, "Attendance");

if (mathsValue !== null) maths = mathsValue;
if (scienceValue !== null) science = scienceValue;
if (englishValue !== null) english = englishValue;
if (attendanceValue !== null) attendance = attendanceValue;

if (errors !== "") {
  console.error("INPUT ERRORS:\n" + errors);
} else {
  const total = maths + science + english;
  const percentage = (total / 300) * 100;

  let grade = "";
  if (percentage >= 90) grade = "A+";
  else if (percentage >= 80) grade = "A";
  else if (percentage >= 70) grade = "B";
  else if (percentage >= 60) grade = "C";
  else if (percentage >= 50) grade = "D";
  else if (percentage >= 40) grade = "E";
  else grade = "F";

  let remark = "";
  switch (grade) {
    case "A+": remark = "Outstanding"; break;
    case "A": remark = "Excellent"; break;
    case "B": remark = "Very good"; break;
    case "C":
    case "D": remark = "Satisfactory"; break;
    case "E": remark = "Just passed. Work harder."; break;
    default: remark = "Failed. Please retake.";
  }

  const hasPassed = maths >= PASS_MARK && science >= PASS_MARK &&
    english >= PASS_MARK && percentage >= MIN_PERCENTAGE;
  const result = hasPassed ? "Pass" : "Fail";
  const scholarship = percentage >= 85 ? "Eligible" : "Not eligible";
  const hasCertificate = hasPassed && attendance >= 75;

  const reasons = [];
  if (!hasPassed) {
    if (maths < PASS_MARK) reasons.push("Maths is below 35");
    if (science < PASS_MARK) reasons.push("Science is below 35");
    if (english < PASS_MARK) reasons.push("English is below 35");
    if (percentage < MIN_PERCENTAGE) reasons.push("percentage is below 40");
  }

  let certificateReason = "";
  if (!hasCertificate) {
    if (!hasPassed && attendance < 75) certificateReason = " (result is Fail and attendance below 75%)";
    else if (!hasPassed) certificateReason = " (result is Fail)";
    else certificateReason = " (attendance below 75%)";
  }

  console.log(`=== RESULT: ${studentName} ===
Maths: ${maths}    Science: ${science}    English: ${english}
Total: ${total} / 300    Percentage: ${percentage.toFixed(2)}%
Grade: ${grade}    Remark: ${remark}
Result: ${result}${reasons.length ? " (" + reasons.join(", ") + ")" : ""}
Scholarship: ${scholarship}
Attendance: ${attendance}%
Certificate: ${hasCertificate ? "Yes" : "No" + certificateReason}`);
}

/*
TEST CASES:
1) 92 / 85 / 78 / 80 => 85.00%, Grade A, Pass, Scholarship Eligible, Certificate Yes.
2) 95 / 95 / 95 / 90 => 95.00%, Grade A+, Outstanding, Eligible, Certificate Yes.
3) 30 / 80 / 90 / 80 => 66.67%, Grade C, Fail (Maths below 35), Certificate No.
4) 40 / 40 / 40 / 70 => 40.00%, Grade E, Pass, Certificate No (attendance below 75).
5) 35 / 35 / 35 / 75 => 35.00%, Grade F, Fail (percentage below 40).
6) 100 / 100 / 100 / 75 => 100.00%, Grade A+, Pass, Certificate Yes.
7) 105 / abc / empty / Cancel => field error(s), no result.
*/
