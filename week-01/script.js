
// Student array
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

// Add Student Function
function addStudent() {

    let name = document.getElementById("name").value.trim();
    let regno = document.getElementById("regno").value.trim();
    let department = document.getElementById("department").value.trim();

    if (name === "" || regno === "" || department === "") {
        alert("Please fill all fields");
        return;
    }

    // Check duplicate register number
    if (students.some(s => s.regno === regno)) {
        alert("Register number already exists");
        return;
    }

    // Object creation
    let student = {
        name: name,
        regno: regno,
        department: department
    };

    // Add object to array
    students.push(student);

    saveStudents();

    // Clear input fields
    document.getElementById("name").value = "";
    document.getElementById("regno").value = "";
    document.getElementById("department").value = "";

    displayStudents();

    alert("Student Added Successfully!");
}

// Save data as JSON in browser storage
function saveStudents() {
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}

// Display Students
function displayStudents(list = students) {

    let container = document.getElementById("studentList");

    container.innerHTML = "";

    list.forEach((student) => {

        let card = document.createElement("div");
        card.className = "student";

        let details = document.createElement("p");
        details.textContent =
            "Name: " + student.name +
            " | Register No: " + student.regno +
            " | Department: " + student.department;

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete";

        deleteButton.addEventListener("click", () => {
            deleteStudent(student.regno);
        });

        card.appendChild(details);
        card.appendChild(deleteButton);

        container.appendChild(card);
    });
}

// Search Student Function
function searchStudent() {

    let searchValue = document
        .getElementById("search")
        .value.toLowerCase();

    let filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchValue) ||
        student.regno.toLowerCase().includes(searchValue)
    );

    displayStudents(filteredStudents);
}

// Delete Student Function
function deleteStudent(regno) {

    students = students.filter(student =>
        student.regno !== regno
    );

    saveStudents();
    displayStudents();
}

// Display saved students when page opens
displayStudents();
