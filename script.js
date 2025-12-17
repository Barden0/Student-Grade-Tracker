// Array to store student objects
let students = JSON.parse(localStorage.getItem("students")) || [];

// Get DOM elements
const form = document.getElementById("studentForm");
const nameInput = document.getElementById("studentName");
const gradeInput = document.getElementById("studentGrade");
const tableBody = document.getElementById("studentTable");
const averageDisplay = document.getElementById("average");

// Load saved students on page load
renderStudents();
updateAverage();

// Handle form submission
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const grade = Number(gradeInput.value);

  // Validation
  if (name === "") {
    alert("Student name cannot be empty");
    return;
  }

  if (isNaN(grade) || grade < 0 || grade > 100) {
    alert("Grade must be a number between 0 and 100");
    return;
  }

  // Create student object
  const student = {
    id: Date.now(),
    name: name,
    grade: grade
  };

  students.push(student);

  // Save to localStorage
  localStorage.setItem("students", JSON.stringify(students));

  renderStudents();
  updateAverage();

  // Clear inputs
  nameInput.value = "";
  gradeInput.value = "";
});

// Display students in the table
function renderStudents() {
  tableBody.innerHTML = "";

  const avg = calculateAverage();

  students.forEach(student => {
    const row = document.createElement("tr");

    // Highlight above average (bonus)
    if (student.grade > avg) {
      row.classList.add("above-average");
    }

    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.grade}</td>
      <td>
        <button onclick="deleteStudent(${student.id})">Delete</button>
      </td>
    `;

    tableBody.appendChild(row);
  });
}

// Delete student
function deleteStudent(id) {
  students = students.filter(student => student.id !== id);

  // Update localStorage after delete
  localStorage.setItem("students", JSON.stringify(students));

  renderStudents();
  updateAverage();
}

// Calculate average grade
function calculateAverage() {
  if (students.length === 0) {
    return 0;
  }

  const total = students.reduce((sum, student) => sum + student.grade, 0);
  return (total / students.length).toFixed(2);
}

// Update average display
function updateAverage() {
  averageDisplay.textContent = calculateAverage();
}
