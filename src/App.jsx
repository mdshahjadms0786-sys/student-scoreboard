import { useState } from "react";
import Headers from "./components/Headers.jsx";
import StudentTable from "./components/StudentTable.jsx";
import AddStudentForm from "./components/AddStudentForm.jsx";
import "./App.css";

function App() {

  // Student data
  const [students, setStudents] = useState([
    { id: 1, name: "Aryan", marks: 72 },
    { id: 2, name: "Priyanka", marks: 45 },
    { id: 3, name: "Rohan", marks: 88 },
    { id: 4, name: "Divya", marks: 33 },
    { id: 5, name: "Karan", marks: 91 },
    { id: 6, name: "Mehak", marks: 55 },
    { id: 7, name: "Yash", marks: 28 },
  ]);

  //  Add new student
  const handleAddStudent = (name, marks) => {
    const newStudent = {
      id: Date.now(),
      name: name,
      marks: Number(marks),
    };

    setStudents([...students, newStudent]);
  };

  //  Update marks
  const handleUpdateScore = (id, newMarks) => {
    const updatedStudents = students.map((student) =>
      student.id === id
        ? { ...student, marks: Number(newMarks) }
        : student
    );

    setStudents(updatedStudents);
  };

  //  Stats calculation
  const totalStudents = students.length;

  const passCount = students.filter((s) => s.marks >= 40).length;

  const failCount = students.filter((s) => s.marks < 40).length;

  const averageMarks =
    totalStudents === 0
      ? 0
      : students.reduce((sum, s) => sum + s.marks, 0) / totalStudents;

  return (
    <div>

      {/* Header */}
      <Headers />

      {/* Form (Top) */}
      <AddStudentForm onAddStudent={handleAddStudent} />

      {/* Stats Box */}
      <div className="stats-box">
        <p>Total Students: {totalStudents}</p>
        <p>Pass: {passCount}</p>
        <p>Fail: {failCount}</p>
        <p>Average: {averageMarks.toFixed(2)}</p>
      </div>

      {/* Table */}
      <StudentTable
        students={students}
        onUpdateScore={handleUpdateScore}
      />

    </div>
  );
}

export default App;