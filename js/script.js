let students = JSON.parse(localStorage.getItem("students")) || [];

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents() {

    let table = document.getElementById("studentRecords");

    table.innerHTML = "";

    students.forEach(function(student, index) {

        let row = table.insertRow();

        row.insertCell(0).textContent = student.name;
        row.insertCell(1).textContent = student.studentClass;

        let actions = row.insertCell(2);

        let editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.onclick = function() {

            let newName = prompt("Enter new name", student.name);

            if (newName === null) return;

            let newClass = prompt("Enter new class", student.studentClass);

            if (newClass === null) return;

            if (newName.trim() === "" || newClass.trim() === "") {
                alert("Details cannot be empty");
                return;
            }

            students[index].name = newName.trim();
            students[index].studentClass = newClass.trim();

            saveStudents();
            displayStudents();
        };

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {

            if (confirm("Delete this student?")) {

                students.splice(index, 1);

                saveStudents();
                displayStudents();
            }
        };

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

    });
}

document.getElementById("studentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("studentName").value.trim();

    let studentClass = document.getElementById("studentClass").value.trim();

    if (name === "" || studentClass === "") {
        alert("Please enter all details");
        return;
    }

    students.push({
        name: name,
        studentClass: studentClass
    });

    saveStudents();
    displayStudents();

    document.getElementById("studentForm").reset();

});

displayStudents();
