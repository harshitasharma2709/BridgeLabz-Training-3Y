const API = "http://localhost:3002/employees";

let tbody = document.getElementById("employees");
let errorBox = document.getElementById("error");

function loadEmployees() {

    let xhr = new XMLHttpRequest();

    xhr.open("GET", API);

    xhr.onload = function () {

        if (xhr.status >= 200 && xhr.status < 300) {

            let employees = JSON.parse(xhr.responseText);

            tbody.innerHTML = "";

            employees.forEach(emp => {

                let tr = document.createElement("tr");

                tr.innerHTML = `
                    <td>${emp.id}</td>
                    <td>${emp.name}</td>
                    <td>${emp.status}</td>
                    <td>
                        <button data-id="${emp.id}"
                        data-status="${emp.status}">
                            Toggle Status
                        </button>
                    </td>
                `;

                tbody.appendChild(tr);

            });

        } else {
            errorBox.textContent = "Could not load employees";
        }
    };

    xhr.onerror = function () {
        errorBox.textContent = "Network error";
    };

    xhr.send();
}

tbody.addEventListener("click", function (event) {

    if (event.target.tagName !== "BUTTON") return;

    let button = event.target;

    let id = button.dataset.id;
    let oldStatus = button.dataset.status;

    let newStatus =
        oldStatus === "active" ? "inactive" : "active";

    let row = button.closest("tr");
    let statusCell = row.children[2];

    // Update UI immediately
    statusCell.textContent = newStatus;
    button.dataset.status = newStatus;

    let xhr = new XMLHttpRequest();

    xhr.open("PATCH", `${API}/${id}`);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = function () {

        if (xhr.status < 200 || xhr.status >= 300) {

            statusCell.textContent = oldStatus;
            button.dataset.status = oldStatus;

            errorBox.textContent = "Update failed. Status reverted.";
        }
    };

    xhr.onerror = function () {

        statusCell.textContent = oldStatus;
        button.dataset.status = oldStatus;

        errorBox.textContent = "Network error. Status reverted.";
    };

    xhr.send(JSON.stringify({
        status: newStatus
    }));

});

loadEmployees();