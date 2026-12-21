
"use strict";

// SAMPLE STUDENT DATA

const sampleStudents = [
    { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
    { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
    { id: 3, name: "Divya", subject: "Physics", mark: 76 },
    { id: 4, name: "Karthik", subject: "Chemistry", mark: 63 },
    { id: 5, name: "Neha", subject: "English Literature", mark: 48 }
];

let students = sampleStudents.map(student => ({ ...student }));

// GET GRADE

function getGrade(mark) {
    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";
    return "Needs practice";
}

// CALCULATE AVERAGE

function calculateAverage() {
    if (students.length === 0) return "0";

    const total = students.reduce(
        (sum, student) => sum + student.mark, 0
    );

    return (total / students.length).toFixed(1);
}

// FIND HIGHEST MARK

function findHighestMark() {
    if (students.length === 0) return null;

    return students.reduce((highest, student) =>
        student.mark > highest.mark ? student : highest
    );
}

// UPDATE STATISTICS

function updateStatistics() {

    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("averageMark").textContent =
        calculateAverage();

    const highest = findHighestMark();

    document.getElementById("highestMark").textContent =
        highest ? highest.mark : "0";

    document.getElementById("topScorer").textContent =
        highest ? "Top scorer: " + highest.name : "No records";

    document.getElementById("topGrade").textContent =
        highest ? getGrade(highest.mark) : "—";
}

// CREATE GRADE BADGE

function createGradeBadge(mark) {

    const grade = getGrade(mark);
    const badge = document.createElement("span");

    badge.classList.add("grade");

    if (grade === "A+") {
        badge.classList.add("grade-a");
    } else if (grade === "A") {
        badge.classList.add("grade-a");
    } else if (grade === "B") {
        badge.classList.add("grade-b");
    } else if (grade === "C" || grade === "D") {
        badge.classList.add("grade-c");
    } else {
        badge.classList.add("grade-low");
    }

    badge.textContent = grade;

    return badge;
}

// DISPLAY STUDENTS

function displayStudents(list = students) {

    const tableBody = document.getElementById("studentTableBody");
    const emptyMessage = document.getElementById("emptyMessage");

    tableBody.replaceChildren();

    emptyMessage.style.display =
        list.length === 0 ? "block" : "none";

    list.forEach(student => {

        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        idCell.textContent = "#" + student.id;
        idCell.className = "id-cell";

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        const subjectCell = document.createElement("td");
        subjectCell.textContent = student.subject;

        const markCell = document.createElement("td");
        markCell.textContent = student.mark;
        markCell.className = "mark-cell";

        const gradeCell = document.createElement("td");
        gradeCell.appendChild(createGradeBadge(student.mark));

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";
        deleteButton.type = "button";

        deleteButton.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        actionCell.appendChild(deleteButton);

        row.append(
            idCell,
            nameCell,
            subjectCell,
            markCell,
            gradeCell,
            actionCell
        );

        tableBody.appendChild(row);
    });
}

// REFRESH WEBSITE

function refreshView() {
    displayStudents();
    updateStatistics();
}

// SHOW MESSAGE

function showMessage(message, type = "success") {

    const messageElement = document.getElementById("message");

    messageElement.textContent = message;
    messageElement.className = type;
}

// ADD STUDENT

document.getElementById("studentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const subject = document.getElementById("studentSubject").value.trim();
    const mark = Number(document.getElementById("studentMark").value);

    if (
        !name ||
        !subject ||
        !Number.isInteger(mark) ||
        mark < 0 ||
        mark > 100
    ) {
        showMessage(
            "Please enter valid student details and a mark from 0 to 100.",
            "error"
        );
        return;
    }

    const newStudent = {
        id: students.length
            ? Math.max(...students.map(student => student.id)) + 1
            : 1,
        name,
        subject,
        mark
    };

    students.push(newStudent);

    this.reset();

    document.getElementById("searchInput").value = "";

    refreshView();

    showMessage("Student record added successfully.");
});

// SEARCH STUDENTS

document.getElementById("searchInput").addEventListener("input", function() {

    const searchText = this.value.trim().toLowerCase();

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchText) ||
        student.subject.toLowerCase().includes(searchText)
    );

    displayStudents(filteredStudents);
});

// DELETE STUDENT

function deleteStudent(id) {

    students = students.filter(student => student.id !== id);

    refreshView();

    showMessage("Student record deleted successfully.");
}

// EXPORT JSON

document.getElementById("exportBtn").addEventListener("click", function() {

    const jsonText = JSON.stringify(students, null, 2);

    const blob = new Blob([jsonText], {
        type: "application/json"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "students.json";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);

    showMessage("Student records exported successfully.");
});

// IMPORT JSON

document.getElementById("importFile").addEventListener("change", async function() {

    const file = this.files[0];

    if (!file) return;

    try {

        if (!file.name.toLowerCase().endsWith(".json")) {
            throw new Error("Please select a JSON file.");
        }

        const text = await file.text();
        const records = JSON.parse(text);

        if (!Array.isArray(records)) {
            throw new Error("Invalid file: expected an array of student records.");
        }

        const ids = new Set();

        const validRecords = records.every(student => {

            if (
                !student ||
                typeof student !== "object" ||
                Array.isArray(student)
            ) {
                return false;
            }

            const valid =
                Number.isSafeInteger(student.id) &&
                student.id > 0 &&
                typeof student.name === "string" &&
                student.name.trim().length > 0 &&
                typeof student.subject === "string" &&
                student.subject.trim().length > 0 &&
                Number.isInteger(student.mark) &&
                student.mark >= 0 &&
                student.mark <= 100 &&
                !ids.has(student.id);

            if (valid) {
                ids.add(student.id);
            }

            return valid;
        });

        if (!validRecords) {
            throw new Error("Invalid student data. Please check the JSON file.");
        }

        students = records.map(student => ({
            id: student.id,
            name: student.name.trim(),
            subject: student.subject.trim(),
            mark: student.mark
        }));

        document.getElementById("searchInput").value = "";

        refreshView();

        showMessage("Student records imported successfully.");

    } catch (error) {

        showMessage(
            error.message || "Unable to import JSON file.",
            "error"
        );

    } finally {
        this.value = "";
    }
});

// RESET SAMPLE DATA

document.getElementById("resetBtn").addEventListener("click", function() {

    students = sampleStudents.map(student => ({ ...student }));

    document.getElementById("studentForm").reset();
    document.getElementById("searchInput").value = "";

    refreshView();

    showMessage("Sample student data restored successfully.");
});

// INITIAL DISPLAY

refreshView();
