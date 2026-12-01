const API = "http://localhost:3005/timetable";

let daySelect = document.getElementById("day");

async function loadTimetable() {

    let day = daySelect.value;

    let tbody = document.getElementById("schedule");
    let message = document.getElementById("message");

    tbody.innerHTML = "";
    message.textContent = "Loading...";

    try {

        let response = await fetch(`${API}?day=${day}`);

        if (!response.ok) {
            throw new Error("Request failed");
        }

        let data = await response.json();

        message.textContent = "";

        if (data.length === 0) {
            message.textContent = "No classes today.";
            return;
        }

        data.forEach(item => {

            let tr = document.createElement("tr");

            tr.innerHTML = `
                <td>${item.subject}</td>
                <td>${item.faculty}</td>
                <td>${item.time}</td>
            `;

            tbody.appendChild(tr);

        });

    }
    catch (error) {
        message.textContent = "Unable to load timetable.";
        console.log(error);
    }
}

daySelect.addEventListener("change", loadTimetable);

loadTimetable();