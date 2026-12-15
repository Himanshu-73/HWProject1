let students = [];

document.getElementById("studentForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let firstName = document.getElementById("firstName").value;
    let lastName = document.getElementById("lastName").value;
    let rollNo = document.getElementById("rollNo").value;
    let age = Number(document.getElementById("age").value);
    let department = document.getElementById("department").value;
    let semester = Number(document.getElementById("semester").value);
    let m1 = Number(document.getElementById("marks1").value);
    let m2 = Number(document.getElementById("marks2").value);
    let m3 = Number(document.getElementById("marks3").value);

    let total = m1 + m2 + m3;
    let percentage = (total / 300) * 100;
    let grade = "F";

    if (percentage >= 80) grade = "A";
    else if (percentage >= 60) grade = "B";
    else if (percentage >= 40) grade = "C";

    let student = {
        name: firstName + " " + lastName,
        rollNo: rollNo,
        age: age,
        department: department,
        semester: semester,
        marks: [m1, m2, m3],
        total: total,
        percentage: percentage.toFixed(2),
        grade: grade
    };

    students.push(student);
    renderTable(students);
    this.reset();
});

function renderTable(data) {
    let body = document.getElementById("tableBody");
    body.innerHTML = "";

    for (let i = 0; i < data.length; i++) {
        body.innerHTML += `
            <tr>
                <td>${data[i].rollNo}</td>
                <td>${data[i].name}</td>
                <td>${data[i].age}</td>
                <td>${data[i].department}</td>
                <td>${data[i].semester}</td>
                <td>${data[i].total}</td>
                <td>${data[i].percentage}%</td>
                <td>${data[i].grade}</td>
                <td><button onclick="deleteStudent(${i})">Delete</button></td>
            </tr>
        `;
    }
}

function deleteStudent(index) {
    students.splice(index, 1);
    renderTable(students);
}

function searchStudent() {
    let text = document.getElementById("search").value.toLowerCase();
    let filtered = students.filter(s =>
        s.name.toLowerCase().includes(text) ||
        s.rollNo.toLowerCase().includes(text)
    );
    renderTable(filtered);
}