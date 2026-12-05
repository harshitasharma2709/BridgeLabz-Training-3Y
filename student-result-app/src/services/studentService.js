
const API = "http://localhost:3001/students";

export const getStudents = async () => {
    const res = await fetch(API);
    if (!res.ok) throw new Error("Failed to load students");
    return res.json();
};

export const addStudent = async (student) => {
    const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student)
    });
    if (!res.ok) throw new Error("Add failed");
    return res.json();
};

export const updateStudent = async (id, student) => {
    const res = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student)
    });
    if (!res.ok) throw new Error("Update failed");
    return res.json();
};

export const deleteStudent = async (id) => {
    const res = await fetch(`${API}/${id}`, {
        method: "DELETE"
    });
    if (!res.ok) throw new Error("Delete failed");
};
