// ========================================
// 1. Student Class - Encapsulation
// ========================================

class Student {

#name;
#grade1;
#grade2;
#grade3;
#attendance;

constructor(name, grade1, grade2, grade3, attendance) {
    this.name = name;
    this.grade1 = grade1;
    this.grade2 = grade2;
    this.grade3 = grade3;
    this.attendance = attendance;
}

// Name Setter and Getter
set name(value) {
    if (!value || value.trim() === "") {
        throw new Error("Student name is required!");
    }

    this.#name = value.trim();
}

get name() {
    return this.#name;
}

// Grade 1 Setter and Getter
set grade1(value) {
    if (value === "" || value === null || !Number.isFinite(value)) {
        throw new Error("Subject 1 grade is required!");
    }

    if (value < 0 || value > 100) {
        throw new Error("Subject 1 must be between 0 and 100!");
    }

    this.#grade1 = value;
}

get grade1() {
    return this.#grade1;
}

// Grade 2 Setter and Getter
set grade2(value) {
    if (value === "" || value === null || !Number.isFinite(value)) {
        throw new Error("Subject 2 grade is required!");
    }

    if (value < 0 || value > 100) {
        throw new Error("Subject 2 must be between 0 and 100!");
    }

    this.#grade2 = value;
}

get grade2() {
    return this.#grade2;
}

// Grade 3 Setter and Getter
set grade3(value) {
    if (value === "" || value === null || !Number.isFinite(value)) {
        throw new Error("Subject 3 grade is required!");
    }

    if (value < 0 || value > 100) {
        throw new Error("Subject 3 must be between 0 and 100!");
    }

    this.#grade3 = value;
}

get grade3() {
    return this.#grade3;
}

// Attendance Setter and Getter
set attendance(value) {
    if (value === "" || value === null || !Number.isFinite(value)) {
        throw new Error("Attendance is required!");
    }

    if (value < 0 || value > 100) {
        throw new Error("Attendance must be between 0 and 100!");
    }

    this.#attendance = value;
}

get attendance() {
    return this.#attendance;
}

// Calculate Average
get average() {
    return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
}

}

// ========================================
// 2. Students Array
// ========================================

let studentsList = [];

// ========================================
// 3. DOM Elements
// ========================================

const studentForm = document.getElementById("studentForm");

const nameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");

const studentsDisplay = document.getElementById("studentsDisplay");
const errorMessage = document.getElementById("errorMessage");

const graceButton = document.getElementById("graceButton");
const graceReport = document.getElementById("graceReport");

// ========================================
// 4. Add Student - Try and Catch
// ========================================

studentForm.onsubmit = function(event) {

event.preventDefault();

try {

    const name = nameInput.value;
    if (
    grade1Input.value.trim() === "" ||
    grade2Input.value.trim() === "" ||
    grade3Input.value.trim() === "" ||
    attendanceInput.value.trim() === ""
) {
    throw new Error("All grades and attendance are required!");
}

const grade1 = Number(grade1Input.value);
const grade2 = Number(grade2Input.value);
const grade3 = Number(grade3Input.value);
const attendance = Number(attendanceInput.value);


    const student = new Student(
        name,
        grade1,
        grade2,
        grade3,
        attendance
    );

    studentsList.push(student);

    errorMessage.innerHTML = "";

    displayStudents();

    studentForm.reset();

    graceReport.innerHTML =
        '<p class="text-muted text-center">Final report will appear here.</p>';

} catch (error) {

    errorMessage.textContent = error.message;

}

};

// ========================================
// 5. Display Students
// ========================================

function displayStudents() {

studentsDisplay.innerHTML = "";

studentsList.forEach(function(student) {

    const row = `
        <tr>
            <td>${student.name}</td>
            <td>${student.grade1}</td>
            <td>${student.grade2}</td>
            <td>${student.grade3}</td>
            <td>${student.attendance}%</td>
            <td>${student.average.toFixed(2)}</td>
        </tr>
    `;

    studentsDisplay.innerHTML += row;

});

}

// ========================================
// 6. Grace Committee
// Filter, Map and Reduce
// ========================================

graceButton.onclick = function() {

// Filter students with average between 40 and 49
const weakStudents = studentsList.filter(function(student) {

    return student.average >= 40 && student.average < 50;

});


// Check if there are no weak students
if (weakStudents.length === 0) {

    graceReport.innerHTML = `
        <div class="alert alert-info text-center">
            No students need grace.
        </div>
    `;

    return;
}


// Map: Add 5 grace marks
const correctedStudents = weakStudents.map(function(student) {

    return {
        name: student.name,
        oldAverage: student.average,
        newAverage: Math.min(student.average + 5, 100)
    };

});


// Reduce: Calculate total new averages
const totalAverage = correctedStudents.reduce(function(total, student) {

    return total + student.newAverage;

}, 0);


// Calculate general average
const generalAverage = totalAverage / correctedStudents.length;


// Display Final Report
let reportRows = "";

correctedStudents.forEach(function(student) {

    reportRows += `
        <tr>
            <td>${student.name}</td>
            <td>${student.oldAverage.toFixed(2)}</td>
            <td>${student.newAverage.toFixed(2)}</td>
        </tr>
    `;

});


graceReport.innerHTML = `
    <h4 class="section-title text-center">
        Grace Committee Final Report
    </h4>

    <div class="alert alert-warning">
        <strong>Number of students:</strong>
        ${correctedStudents.length}
    </div>

    <div class="table-responsive">
        <table class="table table-bordered text-center">
            <thead>
                <tr>
                    <th>Student Name</th>
                    <th>Old Average</th>
                    <th>New Average</th>
                </tr>
            </thead>

            <tbody>
                ${reportRows}
            </tbody>
        </table>
    </div>

    <div class="alert alert-success text-center">
        <strong>General Average After Grace:</strong>
        ${generalAverage.toFixed(2)}
    </div>
`;

};