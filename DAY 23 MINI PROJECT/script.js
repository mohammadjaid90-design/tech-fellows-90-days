"use strict";

const SUBJECTS = ["maths", "science", "english"];
const PASS_MARK = 35;
const MIN_PERCENTAGE = 40;

/*
 * calculateTotal(marks)
 * Parameters: marks - an array of subject marks.
 * Returns: the sum of all marks, calculated with reduce.
 */
const calculateTotal = (marks) =>
    marks.reduce((total, mark) => total + mark, 0);

/*
 * calculatePercentage(total)
 * Parameters: total - the student's total marks.
 * Returns: percentage rounded to two decimal places as a number.
 */
const calculatePercentage = (total) =>
    Number(((total / (SUBJECTS.length * 100)) * 100).toFixed(2));

/*
 * getGrade(percentage)
 * Parameters: percentage - a student's percentage.
 * Returns: the grade A+, A, B, C, D, E or F.
 */
const getGrade = (percentage) => {
    if (percentage >= 90) return "A+";
    if (percentage >= 80) return "A";
    if (percentage >= 70) return "B";
    if (percentage >= 60) return "C";
    if (percentage >= 50) return "D";
    if (percentage >= 40) return "E";
    return "F";
};

/*
 * hasPassed(marks, percentage)
 * Parameters: marks - subject marks; percentage - overall percentage.
 * Returns: true only when every mark is at least 35 and percentage is at least 40.
 */
const hasPassed = (marks, percentage) =>
    marks.every(mark => mark >= PASS_MARK) && percentage >= MIN_PERCENTAGE;

/*
 * buildStudent(name, marks)
 * Parameters: name - student's name; marks - an array in maths/science/english order.
 * Returns: a complete student object with subject marks and computed result properties.
 */
const buildStudent = (name, marks) => {
    const total = calculateTotal(marks);
    const percentage = calculatePercentage(total);
    return {
        name: name.trim(),
        marks: {
            maths: marks[0],
            science: marks[1],
            english: marks[2]
        },
        total,
        percentage,
        grade: getGrade(percentage),
        passed: hasPassed(marks, percentage)
    };
};

/*
 * isValidMark(text)
 * Parameters: text - the raw text entered for a subject mark.
 * Returns: true only for a whole-number value from 0 through 100.
 */
const isValidMark = (text) => {
    if (typeof text !== "string" || text.trim() === "") return false;
    const value = Number(text.trim());
    return Number.isInteger(value) && value >= 0 && value <= 100;
};

/*
 * findIndexByName(name, studentList)
 * Parameters: name - name to search; studentList - list to search (defaults to current students).
 * Returns: matching index without case sensitivity, or -1 when not found.
 */
const findIndexByName = (name, studentList = students) =>
    studentList.findIndex(student =>
        student.name.toLowerCase() === name.trim().toLowerCase()
    );

/*
 * getStatistics(studentList)
 * Parameters: studentList - the student records to analyse (defaults to current students).
 * Returns: null for an empty list, otherwise count, average, highest, lowest,
 *          above-average count, passed count and per-subject statistics.
 */
const getStatistics = (studentList = students) => {
    if (studentList.length === 0) return null;

    const averagePercentage = Number((
        studentList.reduce((sum, student) => sum + student.percentage, 0) /
        studentList.length
    ).toFixed(2));

    const highest = studentList.reduce((best, student) =>
        student.percentage > best.percentage ? student : best
    );

    const lowest = studentList.reduce((worst, student) =>
        student.percentage < worst.percentage ? student : worst
    );

    const aboveAverageCount = studentList.filter(
        student => student.percentage > averagePercentage
    ).length;

    const passedCount = studentList.filter(student => student.passed).length;

    const subjects = SUBJECTS.map(subject => {
        const subjectTotal = studentList.reduce(
            (sum, student) => sum + student.marks[subject], 0
        );
        const topper = studentList.reduce((best, student) =>
            student.marks[subject] > best.marks[subject] ? student : best
        );
        return {
            subject,
            average: Number((subjectTotal / studentList.length).toFixed(2)),
            topper: topper.name,
            topMark: topper.marks[subject]
        };
    });

    return {
        count: studentList.length,
        averagePercentage,
        highest,
        lowest,
        aboveAverageCount,
        passedCount,
        subjects
    };
};

/*
 * rankStudents(studentList)
 * Parameters: studentList - student records to rank (defaults to current students).
 * Returns: a new array sorted by percentage descending; the original array is unchanged.
 */
const rankStudents = (studentList = students) =>
    [...studentList].sort((a, b) => b.percentage - a.percentage);

/*
 * getGradeDistribution(studentList)
 * Parameters: studentList - student records to count by grade.
 * Returns: an object whose keys are grades and values are student counts.
 */
const getGradeDistribution = (studentList = students) =>
    studentList.reduce((distribution, student) => {
        distribution[student.grade] = (distribution[student.grade] || 0) + 1;
        return distribution;
    }, {});

/*
 * getStudentsNeedingHelp(studentList)
 * Parameters: studentList - student records to inspect.
 * Returns: comma-separated names of students who failed or scored below 50 percent.
 */
const getStudentsNeedingHelp = (studentList = students) =>
    studentList
        .filter(student => !student.passed || student.percentage < 50)
        .map(student => student.name)
        .join(", ");

/*
 * askName(studentList)
 * Parameters: studentList - existing students used to reject duplicate names.
 * Returns: a trimmed, capitalized unique name, or null when Cancel is pressed.
 */
const askName = (studentList = students) => {
    while (true) {
        const input = prompt("Enter student name (Cancel to stop):");
        if (input === null) return null;

        const name = input.trim();
        if (name === "") {
            alert("Name cannot be empty.");
            continue;
        }

        const formattedName = name.charAt(0).toUpperCase() + name.slice(1);
        const duplicate = studentList.some(
            student => student.name.toLowerCase() === formattedName.toLowerCase()
        );

        if (duplicate) {
            alert("This student already exists. Enter a different name.");
            continue;
        }

        return formattedName;
    }
};

/*
 * askMark(subject)
 * Parameters: subject - the subject whose mark is requested.
 * Returns: a valid whole-number mark from 0 to 100, or null when Cancel is pressed.
 */
const askMark = (subject) => {
    while (true) {
        const input = prompt("Enter " + subject + " marks (0 to 100):");
        if (input === null) return null;

        if (isValidMark(input)) return Number(input.trim());
        alert("Invalid mark. Enter a whole number from 0 to 100.");
    }
};

/*
 * askSubject()
 * Parameters: none.
 * Returns: a valid subject name in lowercase, or null when Cancel is pressed.
 */
const askSubject = () => {
    while (true) {
        const input = prompt("Enter subject: maths, science or english");
        if (input === null) return null;

        const subject = input.trim().toLowerCase();
        if (SUBJECTS.includes(subject)) return subject;
        alert("Invalid subject. Choose maths, science or english.");
    }
};

/*
 * askMenuChoice()
 * Parameters: none.
 * Returns: a menu choice from 1 to 9 as a string, or null when Cancel is pressed.
 */
const askMenuChoice = () => {
    while (true) {
        const input = prompt(
            "STUDENT MARKS MANAGER v3\n" +
            "1. Add student\n2. Show all\n3. Statistics\n4. Search\n" +
            "5. Update marks\n6. Remove student\n7. Ranking\n" +
            "8. Export JSON\n9. Exit\n\nEnter choice:"
        );

        if (input === null) return null;
        const choice = input.trim();

        if (/^[1-9]$/.test(choice)) return choice;
        alert("Enter a menu number from 1 to 9.");
    }
};

/*
 * printStudentTable(studentList)
 * Parameters: studentList - student records to display.
 * Returns: nothing; prints a table and performs no calculations.
 */
const printStudentTable = (studentList) => {
    if (studentList.length === 0) {
        console.log("No students yet.");
        return;
    }

    const rows = studentList.map(student => ({
        Name: student.name,
        Maths: student.marks.maths,
        Science: student.marks.science,
        English: student.marks.english,
        Total: student.total,
        Percentage: student.percentage.toFixed(2),
        Grade: student.grade,
        Result: student.passed ? "Pass" : "Fail"
    }));

    console.table(rows);
};

/*
 * printStatistics(stats)
 * Parameters: stats - the object returned by getStatistics.
 * Returns: nothing; prints the already-calculated statistics only.
 */
const printStatistics = (stats) => {
    if (stats === null) {
        console.log("No students yet.");
        return;
    }

    console.log("Class average: " + stats.averagePercentage.toFixed(2));
    console.log("Highest: " + stats.highest.name + " (" +
        stats.highest.percentage.toFixed(2) + "%)");
    console.log("Lowest: " + stats.lowest.name + " (" +
        stats.lowest.percentage.toFixed(2) + "%)");
    console.log("Above class average: " + stats.aboveAverageCount);
    console.log("Students passed: " + stats.passedCount);
    console.log("--- Subject averages and toppers ---");

    stats.subjects.forEach(item => {
        console.log(item.subject + ": " + item.average +
            " | Topper: " + item.topper + " (" + item.topMark + ")");
    });

    console.log("Grade distribution:", getGradeDistribution(students));
    console.log("Students needing help: " + getStudentsNeedingHelp(students));
};

/*
 * printRanking(rankedStudents)
 * Parameters: rankedStudents - an already sorted student array.
 * Returns: nothing; prints the ranking without sorting or changing data.
 */
const printRanking = (rankedStudents) => {
    console.table(rankedStudents.map((student, index) => ({
        Rank: index + 1,
        Name: student.name,
        Percentage: student.percentage.toFixed(2),
        Grade: student.grade
    })));
};

/*
 * printStudentJson(student)
 * Parameters: student - the student record to display.
 * Returns: nothing; prints formatted JSON only.
 */
const printStudentJson = (student) => {
    console.log(JSON.stringify(student, null, 2));
};

/*
 * runTests()
 * Parameters: none.
 * Returns: nothing; runs silent console.assert checks for calculation and validation functions.
 */
const runTests = () => {
    console.assert(calculateTotal([92, 85, 78]) === 255, "calculateTotal test failed");
    console.assert(calculatePercentage(255) === 85, "calculatePercentage test failed");

    console.assert(getGrade(100) === "A+", "Grade 100 failed");
    console.assert(getGrade(90) === "A+", "Grade 90 failed");
    console.assert(getGrade(89.99) === "A", "Grade 89.99 failed");
    console.assert(getGrade(80) === "A", "Grade 80 failed");
    console.assert(getGrade(79.99) === "B", "Grade 79.99 failed");
    console.assert(getGrade(70) === "B", "Grade 70 failed");
    console.assert(getGrade(60) === "C", "Grade 60 failed");
    console.assert(getGrade(50) === "D", "Grade 50 failed");
    console.assert(getGrade(40) === "E", "Grade 40 failed");
    console.assert(getGrade(39.99) === "F", "Grade 39.99 failed");

    console.assert(hasPassed([35, 35, 35], 35) === false,
        "Pass boundary 35 percent failed");
    console.assert(hasPassed([40, 40, 40], 40) === true,
        "Pass boundary 40 percent failed");
    console.assert(hasPassed([34, 50, 50], 50) === false,
        "A mark of 34 must fail");

    console.assert(isValidMark("55") === true, "Valid mark failed");
    console.assert(isValidMark("0") === true, "Zero mark failed");
    console.assert(isValidMark("100") === true, "100 mark failed");
    console.assert(isValidMark("55.5") === false, "Decimal mark must be invalid");
    console.assert(isValidMark("abc") === false, "Text mark must be invalid");
    console.assert(isValidMark("") === false, "Empty mark must be invalid");
    console.assert(isValidMark("101") === false, "101 must be invalid");

    console.assert(findIndexByName("meena", students) === 2,
        "Case-insensitive findIndex failed");
    console.assert(getStatistics([]) === null, "Empty statistics must return null");

    const originalOrder = students.map(student => student.name).join(",");
    const ranked = rankStudents(students);
    console.assert(ranked[0].name === "Meena", "Ranking top student failed");
    console.assert(students.map(student => student.name).join(",") === originalOrder,
        "Ranking changed original order");
};

// Starting records match Day 21 and Day 22. Each record is built by the same pure function.
const students = [
    buildStudent("Asha", [92, 85, 78]),
    buildStudent("Ravi", [65, 70, 58]),
    buildStudent("Meena", [88, 95, 91]),
    buildStudent("Karan", [30, 45, 50]),
    buildStudent("Sara", [72, 68, 80])
];

// Tests run first. Passing assertions produce no console output.
runTests();

/*
 * addStudent()
 * Parameters: none; obtains the name and marks through input functions.
 * Returns: nothing; this menu action is allowed to add one complete student to students.
 */
const addStudent = () => {
    const name = askName();
    if (name === null) {
        console.log("Add student cancelled.");
        return;
    }

    const marks = [];
    for (const subject of SUBJECTS) {
        const mark = askMark(subject);
        if (mark === null) {
            console.log("Add cancelled. No student was added.");
            return;
        }
        marks.push(mark);
    }

    const student = buildStudent(name, marks);
    students.push(student);
    console.log("Student added successfully.");
    printStudentJson(student);
};

/*
 * updateMarks()
 * Parameters: none; asks which student, subject and mark to update.
 * Returns: nothing; this menu action replaces one student record after valid input.
 */
const updateMarks = () => {
    const name = prompt("Enter student name to update:");
    if (name === null) {
        console.log("Update cancelled.");
        return;
    }

    const index = findIndexByName(name);
    if (name.trim() === "" || index === -1) {
        console.log("Student not found.");
        return;
    }

    const subject = askSubject();
    if (subject === null) {
        console.log("Update cancelled.");
        return;
    }

    const mark = askMark(subject);
    if (mark === null) {
        console.log("Update cancelled. Marks were not changed.");
        return;
    }

    const oldStudent = students[index];
    const updatedMarks = SUBJECTS.map(key =>
        key === subject ? mark : oldStudent.marks[key]
    );
    students[index] = buildStudent(oldStudent.name, updatedMarks);
    console.log("Marks updated successfully.");
    printStudentJson(students[index]);
};

/*
 * removeStudent()
 * Parameters: none; asks for a student name and confirmation.
 * Returns: nothing; this menu action removes a matching student with findIndex.
 */
const removeStudent = () => {
    const name = prompt("Enter student name to remove:");
    if (name === null) {
        console.log("Remove cancelled.");
        return;
    }

    const index = findIndexByName(name);
    if (name.trim() === "" || index === -1) {
        console.log("Student not found.");
        return;
    }

    if (confirm("Remove " + students[index].name + "?")) {
        const removed = students.splice(index, 1)[0];
        console.log(removed.name + " removed successfully.");
    } else {
        console.log("Removal cancelled.");
    }
};

// Main menu: input, calculation and printing are delegated to their own functions.
let running = true;

while (running) {
    const choice = askMenuChoice();

    if (choice === null) {
        console.log("Menu cancelled. Exiting.");
        break;
    }

    switch (choice) {
        case "1":
            addStudent();
            break;
        case "2":
            console.log("--- All Students ---");
            printStudentTable(students);
            break;
        case "3":
            console.log("--- Class Statistics ---");
            printStatistics(getStatistics(students));
            break;
        case "4": {
            const name = prompt("Enter student name to search:");
            if (name === null) {
                console.log("Search cancelled.");
                break;
            }
            const index = findIndexByName(name);
            if (name.trim() === "" || index === -1) {
                console.log("Student not found.");
            } else {
                printStudentJson(students[index]);
            }
            break;
        }
        case "5":
            updateMarks();
            break;
        case "6":
            removeStudent();
            break;
        case "7":
            console.log("--- Student Ranking ---");
            printRanking(rankStudents(students));
            break;
        case "8":
            console.log("--- Export JSON ---");
            console.log(JSON.stringify(students, null, 2));
            break;
        case "9":
            console.log("Goodbye!");
            running = false;
            break;
    }
}
