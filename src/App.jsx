import { useState } from "react";
import "./App.css";

function App() {
 const [student, setStudent] = useState({
 name: "",
 age: "",
 course: "",
 });

 const [students, setStudents] = useState([]);

 const handleChange = (e) => {
 setStudent({
 ...student,
 [e.target.name]: e.target.value,
 });
 };


 const addStudent = () => {
 if (!student.name || !student.age || !student.course) {
 alert("Please fill all fields");
 return;
 }

 setStudents([...students, student]);

 setStudent({
 name: "",
 age: "",
 course: "",
 });
 };

 return (
 <div>
  
 {/* Header */}
 <header className="header">
 <h1>Student Management Portal</h1>

 <nav>
 <a href="#home">Home</a>
 <a href="#students">Students</a>
 <a href="#courses">Courses</a>
 <a href="#contact">Contact</a>
 </nav>
 </header>

 {/* Hero Section */}
 <section className="hero">
 <h2>Welcome to Student Portal</h2>
 <p>
 Manage student records easily using React.
 </p>
 </section>

 {/* Cards */}
 <section className="cards">
 <div className="card">
 <h3>Students</h3>
 <p>Total student records managed in one place.</p>
 </div>

 <div className="card">
 <h3>Courses</h3>
 <p>Track enrolled courses and batches.</p>
 </div>

 <div className="card">
 <h3>Reports</h3>
 <p>Generate reports and monitor progress.</p>
 </div>
 </section>

 {/* Form Section */}
 <section className="form-container">
 <h2>Add Student</h2>
 <input
 type="text"
 name="name"
 placeholder="Student Name"
 value={student.name}
 onChange={handleChange}
 />
 <input
 type="number"
 name="age"
 placeholder="Age"
 value={student.age}
 onChange={handleChange}
 />
 <input
 type="text"
 name="course"
 placeholder="Course"
 value={student.course}
 onChange={handleChange}
 />
 <button onClick={addStudent}>
 Add Student
 </button>
 </section>

 {/* Table Section */}
 <section className="table-container">
 <h2>Student Records</h2>

 {students.length === 0 ? (
 <p>No students added yet.</p>
 ) : (
 <table>
 <thead>
 <tr>
 <th>Name</th>
 <th>Age</th>
 <th>Course</th>
 </tr>
 </thead>

 <tbody>
 {students.map((stu, index) => (
 <tr key={index}>
 <td>{stu.name}</td>
 <td>{stu.age}</td>
 <td>{stu.course}</td>
 </tr>
 ))}
 </tbody>

{/* 1. <tbody>
This is a standard HTML tag used to group the body content in an HTML table.
2. {students.map((stu, index) => ( ... ))}
The Curly Braces {}: In React, you use curly braces to drop out of HTML mode and write regular JavaScript inside your JSX.
.map(): This is a JavaScript array method. It loops through the students array one by one.
For every student it finds, it executes the code inside the parentheses and outputs a piece of JSX.
(stu, index):
stu represents the current student object in the loop (e.g., {name: "Alex", age: "20", course: "Math"}).
You can name this whatever you want (like item or student).
index is the numerical position of that student in the array (0, 1, 2, etc.).
3. <tr key={index}>
<tr>: This creates a Table Row.
key={index}: This is crucial for React. Whenever you render a list using .map(), React needs a unique identifier for each item.
This helps React's virtual DOM keep track of which items change, get added, or get deleted, allowing it to update the screen efficiently.
(Note: While using the array index works fine for simple lists, using a unique ID like stu.id is preferred if your list items can be reordered or deleted).
4. <td>{stu.name}</td> (and age, and course)
<td>: This creates a Table Data cell (a column).
{stu.name}: This pulls the specific property out of the current student object and displays it as text inside that table cell. */}

 </table>
 )}
 </section>

 {/* Useful Links */}
 <section className="links">
 <h2>Learning Resources</h2>
 <a
 href="https://react.dev"
 target="_blank"
 rel="noreferrer"
 >
 React Documentation
 </a>
 <a
 href="https://developer.mozilla.org"
 target="_blank"
 rel="noreferrer"
 >
 MDN Web Docs
 </a>
 <a
 href="https://vitejs.dev"
 target="_blank"
 rel="noreferrer"
 >
 Vite Documentation
 </a>
 </section>
 {/* Footer */}
 <footer className="footer">
 <p>
 © 2026 Student Management Portal | Built with React
 </p>
 </footer>
 </div>
 );
}

export default App;