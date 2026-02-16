const express = require("express");
const app = express();

app.use(express.json());

let students = [
  { id: 1, name: "A", mobileno: 8978735498, address: "ABC", age: 20 },
  { id: 2, name: "B", mobileno: 7873547890, address: "BCD", age: 25 }
];

// GET all students
app.get("/student", (req, res) => {
  res.json(students);
});

// GET student by id
app.get("/student/:id", (req, res) => {
  const student = students.find(s => s.id == req.params.id);
  res.json(student);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});