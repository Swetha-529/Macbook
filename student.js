// Initial Array
let students = [
  { id: 1, name: "A", mobileno: 8978735498, address: "ABC", age: 20 },
  { id: 2, name: "B", mobileno: 7873547890, address: "BCD", age: 25 }
];

// ➤ Add new student
function addStudent(student) {
  students.push(student);
}

addStudent({ id: 3, name: "C", mobileno: 9123456789, address: "CDE", age: 22 });

// ➤ Find student by ID
function findStudent(id) {
  return students.find(s => s.id === id);
}

console.log(findStudent(2));

// ➤ Update student
function updateStudent(id, updatedData) {
  let student = students.find(s => s.id === id);
  if (student) Object.assign(student, updatedData);
}

updateStudent(1, { age: 21, address: "XYZ" });

// ➤ Delete student
function deleteStudent(id) {
  students = students.filter(s => s.id !== id);
}

deleteStudent(2);

console.log(students);