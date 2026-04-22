// Array to store students
let students = [];

// Add Student
function addStudent() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let math = Number(document.getElementById("math").value);
    let science = Number(document.getElementById("science").value);
    let english = Number(document.getElementById("english").value);

    let total = math + science + english;
    let avg = total / 3;

    let student = {
        name: name,
        roll: roll,
        math: math,
        science: science,
        english: english,
        total: total,
        average: avg
    };

    students.push(student);
    alert("Student Added!");
    clearFields();
}

// Clear Inputs
function clearFields() {
    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("math").value = "";
    document.getElementById("science").value = "";
    document.getElementById("english").value = "";
}

// Display All Students
function displayStudents() {
    let output = "";

    for (let s of students) {
        output += `
            <p>
            <b>Name:</b> ${s.name} <br>
            <b>Roll:</b> ${s.roll} <br>
            Total: ${s.total} <br>
            Average: ${s.average.toFixed(2)}
            </p><hr>
        `;
    }

    document.getElementById("output").innerHTML = output;
}

// Above 80 Average
function showAbove80() {
    let output = "<h3>Above 80 Average</h3>";

    for (let s of students) {
        if (s.average > 80) {
            output += `<p>${s.name} (${s.average.toFixed(2)})</p>`;
        }
    }

    document.getElementById("output").innerHTML = output;
}

// Failed Students (<40)
function showFailed() {
    let output = "<h3>Failed Students</h3>";

    for (let s of students) {
        if (s.average < 40) {
            output += `<p>${s.name} (${s.average.toFixed(2)})</p>`;
        }
    }

    document.getElementById("output").innerHTML = output;
}

// Count Students
function countStudents() {
    document.getElementById("output").innerHTML =
        "<h3>Total Students: " + students.length + "</h3>";
}