const PASS_MARK = 35;
const MIN_PERCENTAGE = 40;
const SUBJECTS = ["maths", "science", "english"];

// Each student is one object. Marks are stored inside a nested object.
const students = [
    { name: "Asha", marks: { maths: 92, science: 85, english: 78 } },
    { name: "Ravi", marks: { maths: 65, science: 70, english: 58 } },
    { name: "Meena", marks: { maths: 88, science: 95, english: 91 } },
    { name: "Karan", marks: { maths: 30, science: 45, english: 50 } },
    { name: "Sara", marks: { maths: 72, science: 68, english: 80 } }
];

// Calculate and refresh all computed properties for one student.
function recalculateStudent(student) {
    let total = 0;

    // Object.values returns the three subject marks for the total.
    for (const mark of Object.values(student.marks)) {
        total += mark;
    }

    const percentage = Number((total / (SUBJECTS.length * 100) * 100).toFixed(2));
    let grade = "F";

    if (percentage >= 90) grade = "A+";
    else if (percentage >= 80) grade = "A";
    else if (percentage >= 70) grade = "B";
    else if (percentage >= 60) grade = "C";
    else if (percentage >= 50) grade = "D";
    else if (percentage >= 40) grade = "E";

    const passed = SUBJECTS.every(subject =>
        student.marks[subject] >= PASS_MARK
    ) && percentage >= MIN_PERCENTAGE;

    student.total = total;
    student.percentage = percentage;
    student.grade = grade;
    student.passed = passed;
}

// Add computed properties to the starting records before showing the menu.
for (const student of students) {
    recalculateStudent(student);
}

// Find a student without considering upper/lowercase differences.
function findStudentIndex(name) {
    const searchName = name.trim().toLowerCase();
    return students.findIndex(student => student.name.toLowerCase() === searchName);
}

// Ask for a valid mark. Cancel returns null and lets the calling task stop safely.
function askForMark(subject, studentName) {
    while (true) {
        const input = prompt(
            "Enter " + subject + " marks for " + studentName + " (0 to 100):"
        );

        if (input === null) return null;

        const trimmedInput = input.trim();
        const mark = Number(trimmedInput);

        if (
            trimmedInput !== "" &&
            Number.isFinite(mark) &&
            mark >= 0 &&
            mark <= 100
        ) {
            return mark;
        }

        alert("Invalid mark. Enter a number from 0 to 100.");
    }
}

let choice = "";

do {
    console.log("\n========== STUDENT MARKS MANAGER v2 ==========");
    console.log("1. Add student");
    console.log("2. Show all");
    console.log("3. Class statistics");
    console.log("4. Search");
    console.log("5. Update marks");
    console.log("6. Remove student");
    console.log("7. Ranking");
    console.log("8. Export JSON");
    console.log("9. Exit");

    const menuInput = prompt(
        "STUDENT MARKS MANAGER v2\n" +
        "1. Add student\n2. Show all\n3. Class statistics\n" +
        "4. Search\n5. Update marks\n6. Remove student\n" +
        "7. Ranking\n8. Export JSON\n9. Exit\n\nEnter choice:"
    );

    if (menuInput === null) {
        choice = "9";
        console.log("Menu cancelled. Exiting safely.");
    } else {
        choice = menuInput.trim();
    }

    switch (choice) {
        case "1": {
            console.log("--- Add Student ---");
            let name = "";
            let nameAccepted = false;
            let cancelled = false;

            // Validate a non-empty, trimmed and case-insensitively unique name.
            while (!nameAccepted) {
                const nameInput = prompt("Enter student name (Cancel to stop):");

                if (nameInput === null) {
                    cancelled = true;
                    break;
                }

                const trimmedName = nameInput.trim();

                if (trimmedName === "") {
                    alert("Student name cannot be empty.");
                    continue;
                }

                const formattedName =
                    trimmedName.charAt(0).toUpperCase() + trimmedName.slice(1);

                if (students.some(student =>
                    student.name.toLowerCase() === formattedName.toLowerCase()
                )) {
                    alert("Student already exists.");
                    continue;
                }

                name = formattedName;
                nameAccepted = true;
            }

            if (cancelled) {
                console.log("Add cancelled. Nothing was added.");
                break;
            }

            const newMarks = {};
            // Collect each subject mark; Cancel prevents the incomplete record being saved.
            for (const subject of SUBJECTS) {
                const mark = askForMark(subject, name);

                if (mark === null) {
                    cancelled = true;
                    break;
                }

                newMarks[subject] = mark;
            }

            if (cancelled) {
                console.log("Add cancelled. Nothing was added.");
                break;
            }

            const basicInfo = { name: name, marks: newMarks };
            const record = { ...basicInfo };
            recalculateStudent(record);
            students.push(record);

            console.log("Student saved:");
            console.log(JSON.stringify(record, null, 2));
            break;
        }

        case "2": {
            console.log("--- Show All Students ---");

            if (students.length === 0) {
                console.log("No students yet.");
                break;
            }

            const rows = [];

            // Convert student objects into plain display rows for console.table.
            for (const student of students) {
                rows.push({
                    Name: student.name,
                    Maths: student.marks.maths,
                    Science: student.marks.science,
                    English: student.marks.english,
                    Total: student.total,
                    Percent: student.percentage.toFixed(2),
                    Grade: student.grade,
                    Result: student.passed ? "Pass" : "Fail"
                });
            }

            console.table(rows);
            break;
        }

        case "3": {
            console.log("--- Class Statistics ---");

            if (students.length === 0) {
                console.log("No students yet.");
                break;
            }

            let percentageTotal = 0;
            let highestStudent = students[0];
            let lowestStudent = students[0];
            let passedCount = 0;
            let aboveAverageCount = 0;

            // Add percentages and find highest/lowest students in one pass.
            for (const student of students) {
                percentageTotal += student.percentage;

                if (student.percentage > highestStudent.percentage) {
                    highestStudent = student;
                }

                if (student.percentage < lowestStudent.percentage) {
                    lowestStudent = student;
                }

                if (student.passed) passedCount++;
            }

            const classAverage = percentageTotal / students.length;

            // Count students whose percentage is strictly above the class average.
            for (const student of students) {
                if (student.percentage > classAverage) aboveAverageCount++;
            }

            console.log("Class average percentage: " + classAverage.toFixed(2));
            console.log(
                "Highest scorer: " + highestStudent.name +
                " (" + highestStudent.percentage.toFixed(2) + "%)"
            );
            console.log(
                "Lowest scorer: " + lowestStudent.name +
                " (" + lowestStudent.percentage.toFixed(2) + "%)"
            );
            console.log("Students above class average: " + aboveAverageCount);
            console.log("Students passed: " + passedCount);

            console.log("--- Subject Averages and Toppers ---");

            // Bracket notation reads each subject dynamically from the nested marks object.
            for (const subject of SUBJECTS) {
                let subjectTotal = 0;
                let topper = students[0];

                for (const student of students) {
                    subjectTotal += student.marks[subject];

                    if (student.marks[subject] > topper.marks[subject]) {
                        topper = student;
                    }
                }

                console.log(
                    subject + " average: " +
                    (subjectTotal / students.length).toFixed(2) +
                    " | Topper: " + topper.name +
                    " (" + topper.marks[subject] + ")"
                );
            }

            // Object.keys, Object.entries and for...in are demonstrated on a subject record.
            const firstStudent = students[0];
            console.log("Subject keys:", Object.keys(firstStudent.marks));
            console.log("Subject entries:", Object.entries(firstStudent.marks));

            console.log("Subject report using for...in:");
            for (const subject in firstStudent.marks) {
                console.log(subject + ": " + firstStudent.marks[subject]);
            }
            break;
        }

        case "4": {
            console.log("--- Search Student ---");
            const searchInput = prompt("Enter student name to search:");

            if (searchInput === null) {
                console.log("Search cancelled.");
                break;
            }

            const index = findStudentIndex(searchInput);

            if (searchInput.trim() === "" || index === -1) {
                console.log("Student not found.");
            } else {
                console.log(JSON.stringify(students[index], null, 2));
            }
            break;
        }

        case "5": {
            console.log("--- Update Marks ---");
            const nameInput = prompt("Enter student name to update:");

            if (nameInput === null) {
                console.log("Update cancelled.");
                break;
            }

            const studentIndex = findStudentIndex(nameInput);

            if (nameInput.trim() === "" || studentIndex === -1) {
                console.log("Student not found.");
                break;
            }

            const subjectInput = prompt(
                "Enter subject: maths, science or english"
            );

            if (subjectInput === null) {
                console.log("Update cancelled.");
                break;
            }

            const subject = subjectInput.trim().toLowerCase();

            if (!SUBJECTS.includes(subject)) {
                console.log("Invalid subject. Choose maths, science or english.");
                alert("Invalid subject. Choose maths, science or english.");
                break;
            }

            const newMark = askForMark(subject, students[studentIndex].name);

            if (newMark === null) {
                console.log("Update cancelled. Marks were not changed.");
                break;
            }

            // Bracket notation updates the property named by the subject variable.
            students[studentIndex].marks[subject] = newMark;
            recalculateStudent(students[studentIndex]);

            console.log("Marks updated successfully:");
            console.log(JSON.stringify(students[studentIndex], null, 2));
            break;
        }

        case "6": {
            console.log("--- Remove Student ---");
            const removeInput = prompt("Enter student name to remove:");

            if (removeInput === null) {
                console.log("Remove cancelled.");
                break;
            }

            const removeIndex = findStudentIndex(removeInput);

            if (removeInput.trim() === "" || removeIndex === -1) {
                console.log("Student not found. Nothing was removed.");
                break;
            }

            if (confirm("Are you sure you want to remove " +
                students[removeIndex].name + "?")) {
                const removedStudent = students.splice(removeIndex, 1)[0];
                console.log(removedStudent.name + " removed successfully.");
            } else {
                console.log("Removal cancelled.");
            }
            break;
        }

        case "7": {
            console.log("--- Student Ranking ---");

            if (students.length === 0) {
                console.log("No students yet.");
                break;
            }

            // Sort a shallow copy so the original students array keeps its order.
            const rankedStudents = [...students].sort(
                (a, b) => b.percentage - a.percentage
            );

            const rankingRows = [];

            for (let index = 0; index < rankedStudents.length; index++) {
                rankingRows.push({
                    Rank: index + 1,
                    Name: rankedStudents[index].name,
                    Percentage: rankedStudents[index].percentage.toFixed(2)
                });
            }

            console.table(rankingRows);
            console.log("Original student order is unchanged.");
            break;
        }

        case "8": {
            console.log("--- Export JSON ---");

            const exportedJson = JSON.stringify(students, null, 2);
            console.log(exportedJson);

            const restored = JSON.parse(JSON.stringify(students));
            console.log(
                "JSON restore successful:",
                restored.length === students.length
            );
            break;
        }

        case "9":
            console.log("Exiting Student Marks Manager v2. Goodbye!");
            break;

        default:
            console.log("Invalid choice. Enter a number from 1 to 9.");
            alert("Invalid choice. Enter a number from 1 to 9.");
    }

    // TODO: make repeated menu/report formatting a function (Day 23).
} while (choice !== "9");

/*
TEST RESULTS (from Day 22 PDF):
1. Starting statistics: class average 71.13; highest Meena 91.33%; lowest Karan 41.67%;
   above average 3; passed 4; subject averages 69.40 / 72.60 / 71.40.
   Subject toppers: Asha maths 92, Meena science 95, Meena english 91.
   Ranking: Meena 91.33, Asha 85.00, Sara 73.33, Ravi 64.33, Karan 41.67.
2. Add kiran with 70, 80, 90: Kiran, total 240, 80.00%, grade A, Pass.
3. Add ASHA: rejected as a duplicate, regardless of letter case.
4. Cancel while entering a new student's marks: nothing is added.
5. Update Karan's maths from 30 to 40: total 135, 45.00%, grade E, Pass;
   class average 71.80 and passed count 5.
6. Update subject "history" or mark 101: rejected with a message.
7. Remove Ravi, then remove xyz: Ravi is removed; xyz is not found.
8. Export JSON: valid indented JSON; restored.length === students.length is true.
9. Remove everyone, then Show all and Statistics: "No students yet." with no NaN or crash.
*/
