
import { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
    getStudents,
    addStudent,
    updateStudent,
    deleteStudent
} from "./services/studentService";
import "./App.css";

function App() {
    const [students, setStudents] = useState([]);
    const [mode, setMode] = useState("list");
    const [selectedStudent, setSelectedStudent] = useState(null);

    const loadStudents = async () => {
        try {
            const data = await getStudents();
            setStudents(data);
        } catch (error) {
            alert(error.message);
        }
    };

    const saveStudent = async (student) => {
        try {
            if (selectedStudent) {
                await updateStudent(selectedStudent.id, student);
                alert("Student Updated Successfully!");
            } else {
                await addStudent(student);
                alert("Student Added Successfully!");
            }

            setSelectedStudent(null);
            setMode("list");
        } catch (error) {
            alert(error.message);
        }
    };

    const removeStudent = async (id) => {
        if (!window.confirm("Are you sure you want to delete?")) return;

        try {
            await deleteStudent(id);
            alert("Student Deleted Successfully!");
        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="container">
            <h1>Student Result Management System</h1>

            {mode === "list" && (
                <StudentList
                    students={students}
                    onLoad={loadStudents}
                    onAdd={() => {
                        setSelectedStudent(null);
                        setMode("form");
                    }}
                    onEdit={(s) => {
                        setSelectedStudent(s);
                        setMode("form");
                    }}
                    onDelete={removeStudent}
                    onView={(s) => {
                        setSelectedStudent(s);
                        setMode("details");
                    }}
                />
            )}

            {mode === "form" && (
                <StudentForm
                    key={selectedStudent?.id || "new"}
                    student={selectedStudent}
                    onSave={saveStudent}
                    onCancel={() => setMode("list")}
                />
            )}

            {mode === "details" && selectedStudent && (
                <StudentDetails
                    student={selectedStudent}
                    onBack={() => setMode("list")}
                />
            )}
        </div>
    );
}

export default App;
