
import { useState } from "react";

function StudentForm({ student, onSave, onCancel }) {

    const [form, setForm] = useState({
        name: student?.name || "",
        section: student?.section || "",
        marks: student?.marks ?? "",
        grade: student?.grade || ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.name.trim() || !form.section.trim() ||
            form.marks === "" || !form.grade.trim()) {
            alert("Please fill all fields");
            return;
        }

        if (Number(form.marks) < 0 || Number(form.marks) > 100) {
            alert("Marks must be between 0 and 100");
            return;
        }

        onSave({
            ...form,
            name: form.name.trim(),
            section: form.section.trim(),
            grade: form.grade.trim(),
            marks: Number(form.marks)
        });
    };

    return (
        <div>
            <h2>{student ? "Edit Student" : "Add Student"}</h2>

            <form onSubmit={handleSubmit}>
                <input name="name" placeholder="Name"
                    value={form.name} onChange={handleChange} />
                <br /><br />

                <input name="section" placeholder="Section"
                    value={form.section} onChange={handleChange} />
                <br /><br />

                <input name="marks" type="number" placeholder="Marks"
                    value={form.marks} onChange={handleChange}
                    min="0" max="100" />
                <br /><br />

                <input name="grade" placeholder="Grade"
                    value={form.grade} onChange={handleChange} />
                <br /><br />

                <button type="submit">Save Student</button>
                <button type="button" onClick={onCancel}>Cancel</button>
            </form>
        </div>
    );
}

export default StudentForm;
