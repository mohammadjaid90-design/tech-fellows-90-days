const PASS_MARK = 35;
const MIN_PERCENTAGE = 40;
const SUBJECTS = ["Maths", "Science", "English"];

const students = ["Asha", "Ravi", "Meena", "Karan", "Sara"];
const marks = [
    [92, 85, 78],
    [65, 70, 58],
    [88, 95, 91],
    [30, 45, 50],
    [72, 68, 80]
];

let choice = "";

do {
    const menu = prompt(
        "STUDENT MARKS MANAGER\n" +
        "1. Add student\n2. Show all\n3. Class statistics\n" +
        "4. Search\n5. Remove student\n6. Exit\n\nEnter choice:"
    );

    if (menu === null) {
        choice = "6";
        console.log("Menu cancelled. Exiting.");
    } else {
        choice = menu.trim();
    }

    switch (choice) {
        case "1": {
            console.log("--- Add Student ---");
            let name = "";
            let cancelled = false;
            let nameValid = false;

            // Ask for a trimmed, capitalized, non-empty and unique student name.
            while (!nameValid && !cancelled) {
                const input = prompt("Enter student name (Cancel to stop):");
                if (input === null) {
                    cancelled = true;
                    break;
                }
                const trimmed = input.trim();
                if (trimmed === "") {
                    alert("Name cannot be empty.");
                    continue;
                }
                name = trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
                const lowerNames = students.map(student => student.toLowerCase());
                if (lowerNames.indexOf(name.toLowerCase()) !== -1) {
                    alert("Student already exists. Enter another name.");
                    continue;
                }
                nameValid = true;
            }

            if (cancelled) {
                console.log("Add cancelled. No data saved.");
                break;
            }

            const newMarks = [];
            // Collect all three valid marks before pushing either main array.
            for (let subjectIndex = 0; subjectIndex < SUBJECTS.length; subjectIndex++) {
                let markValid = false;
                while (!markValid) {
                    const input = prompt("Enter " + SUBJECTS[subjectIndex] +
                        " marks for " + name + " (0-100):");
                    if (input === null) {
                        cancelled = true;
                        break;
                    }
                    const trimmed = input.trim();
                    const mark = Number(trimmed);
                    if (trimmed === "" || !Number.isFinite(mark) || mark < 0 || mark > 100) {
                        alert("Enter a valid number from 0 to 100.");
                        continue;
                    }
                    newMarks.push(mark);
                    markValid = true;
                }
                if (cancelled) break;
            }

            if (cancelled) {
                console.log("Add cancelled. No partial student data saved.");
            } else {
                students.push(name);
                marks.push(newMarks);
                console.log(name + " added: " + newMarks.join(", "));
            }
            console.log("Arrays remain in sync:", students.length === marks.length);
            // TODO: make repeated input validation a function (Day 23).
            break;
        }

        case "2": {
            console.log("--- Show All Students ---");
            if (students.length === 0) {
                console.log("No students yet.");
                break;
            }
            console.log(
                "Name".padEnd(12) + "Maths".padStart(7) +
                "Science".padStart(9) + "English".padStart(9) +
                "Total".padStart(8) + "%".padStart(9) +
                "Grade".padStart(8) + "Result".padStart(9)
            );

            // Print one aligned report row for each student.
            for (let i = 0; i < students.length; i++) {
                let total = 0;
                // Add the student's three subject marks.
                for (let j = 0; j < SUBJECTS.length; j++) total += marks[i][j];
                const percentage = total / 3;

                let grade = "F";
                if (percentage >= 90) grade = "A+";
                else if (percentage >= 80) grade = "A";
                else if (percentage >= 70) grade = "B";
                else if (percentage >= 60) grade = "C";
                else if (percentage >= 50) grade = "D";
                else if (percentage >= 40) grade = "E";

                const passed = marks[i].every(mark => mark >= PASS_MARK) &&
                    percentage >= MIN_PERCENTAGE;

                console.log(
                    students[i].padEnd(12) +
                    String(marks[i][0]).padStart(7) +
                    String(marks[i][1]).padStart(9) +
                    String(marks[i][2]).padStart(9) +
                    String(total).padStart(8) +
                    percentage.toFixed(2).padStart(9) +
                    grade.padStart(8) +
                    (passed ? "Pass" : "Fail").padStart(9)
                );
            }
            // TODO: make repeated total and grade calculations a function (Day 23).
            break;
        }

        case "3": {
            console.log("--- Class Statistics ---");
            if (students.length === 0) {
                console.log("No students yet.");
                break;
            }

            let sumPercentages = 0;
            let highest = -1;
            let lowest = 101;
            let highestName = "";
            let lowestName = "";
            let passedCount = 0;
            const percentages = [];

            // Calculate each student's percentage, pass status and class extremes.
            for (let i = 0; i < students.length; i++) {
                let total = 0;
                for (let j = 0; j < SUBJECTS.length; j++) total += marks[i][j];
                const percentage = total / 3;
                percentages.push(percentage);
                sumPercentages += percentage;

                if (marks[i].every(mark => mark >= PASS_MARK) &&
                    percentage >= MIN_PERCENTAGE) passedCount++;

                if (percentage > highest) {
                    highest = percentage;
                    highestName = students[i];
                }
                if (percentage < lowest) {
                    lowest = percentage;
                    lowestName = students[i];
                }
            }

            const classAverage = sumPercentages / students.length;
            let aboveAverage = 0;
            // Count students whose percentage is above the class average.
            for (let i = 0; i < percentages.length; i++) {
                if (percentages[i] > classAverage) aboveAverage++;
            }

            console.log("Class average percentage: " + classAverage.toFixed(2));
            console.log("Highest scorer: " + highestName + " (" + highest.toFixed(2) + "%)");
            console.log("Lowest scorer: " + lowestName + " (" + lowest.toFixed(2) + "%)");
            console.log("Students above class average: " + aboveAverage);
            console.log("Students passed: " + passedCount);
            console.log("--- Subject Averages and Toppers ---");

            // Use nested loops to calculate each subject average and find its topper.
            for (let subject = 0; subject < SUBJECTS.length; subject++) {
                let subjectTotal = 0;
                let topMark = -1;
                let topper = "";
                for (let i = 0; i < students.length; i++) {
                    subjectTotal += marks[i][subject];
                    if (marks[i][subject] > topMark) {
                        topMark = marks[i][subject];
                        topper = students[i];
                    }
                }
                console.log(SUBJECTS[subject] + " average: " +
                    (subjectTotal / students.length).toFixed(2) +
                    " | Topper: " + topper + " (" + topMark + ")");
            }
            break;
        }

        case "4": {
            console.log("--- Search Student ---");
            if (students.length === 0) {
                console.log("No students yet.");
                break;
            }
            const input = prompt("Enter student name to search:");
            if (input === null) {
                console.log("Search cancelled.");
                break;
            }
            const query = input.trim().toLowerCase();
            const index = students.map(student => student.toLowerCase()).indexOf(query);

            if (query === "" || index === -1) {
                console.log("Student not found.");
            } else {
                let total = 0;
                // Calculate the selected student's total from the three subject columns.
                for (let j = 0; j < SUBJECTS.length; j++) total += marks[index][j];
                const percentage = total / 3;
                let grade = "F";
                if (percentage >= 90) grade = "A+";
                else if (percentage >= 80) grade = "A";
                else if (percentage >= 70) grade = "B";
                else if (percentage >= 60) grade = "C";
                else if (percentage >= 50) grade = "D";
                else if (percentage >= 40) grade = "E";

                console.log("Student: " + students[index]);
                console.log("Maths: " + marks[index][0]);
                console.log("Science: " + marks[index][1]);
                console.log("English: " + marks[index][2]);
                console.log("Total: " + total);
                console.log("Percentage: " + percentage.toFixed(2) + "%");
                console.log("Grade: " + grade);
            }
            // TODO: make repeated grade calculation a function (Day 23).
            break;
        }

        case "5": {
            console.log("--- Remove Student ---");
            if (students.length === 0) {
                console.log("No students yet.");
                break;
            }
            const input = prompt("Enter student name to remove:");
            if (input === null) {
                console.log("Remove cancelled.");
                break;
            }
            const query = input.trim().toLowerCase();
            const index = students.map(student => student.toLowerCase()).indexOf(query);

            if (query === "" || index === -1) {
                console.log("Student not found.");
            } else if (confirm("Remove " + students[index] + "?")) {
                const removedName = students[index];
                // Remove the same index from both arrays to keep them synchronized.
                students.splice(index, 1);
                marks.splice(index, 1);
                console.log(removedName + " removed successfully.");
                console.log("Arrays remain in sync:", students.length === marks.length);
            } else {
                console.log("Removal cancelled.");
            }
            break;
        }

        case "6":
            console.log("Exiting Student Marks Manager. Goodbye!");
            break;

        default:
            console.log("Invalid choice. Enter a number from 1 to 6.");
            alert("Invalid choice. Enter a number from 1 to 6.");
    }
} while (choice !== "6");

/*
TEST RESULTS (PDF test cases):
1. Starting data: class average 71.13; highest Meena 91.33%; lowest Karan 41.67%;
   above average 3; passed 4; subject averages 69.40 / 72.60 / 71.40.
   Subject toppers: Asha Maths 92, Meena Science 95, Meena English 91.
2. Add kiran with 70, 80, 90: saved as Kiran; list and statistics update.
3. Add ASHA: rejected as a case-insensitive duplicate.
4. Mark 101, abc or empty: asks again; Cancel aborts add with no partial array changes.
5. Search meena: found; search xyz: Student not found.
6. Remove first and last students: same index removed from both arrays.
7. Remove all students: Show all and Statistics print No students yet; no NaN.
*/
