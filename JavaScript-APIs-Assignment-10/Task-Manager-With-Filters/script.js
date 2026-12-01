const API = "http://localhost:3003/tasks";

function loadTasks() {

    let selected = $("#filter").val();
    let params = {};

    if (selected === "completed") {
        params.completed = true;
    }
    else if (selected !== "all") {
        params.priority = selected;
    }

    $.ajax({
        url: API,
        method: "GET",
        data: params,

        success: function (tasks) {

            $("#taskList").empty();
            $("#message").text("");

            if (tasks.length === 0) {
                $("#message").text("No tasks found");
                return;
            }

            tasks.forEach(task => {

                $("#taskList").append(`
                    <li>
                        <span>${task.title} - ${task.priority}</span>

                        <input type="checkbox"
                            class="task-check"
                            data-id="${task.id}"
                            ${task.completed ? "checked" : ""}>
                        Completed
                    </li>
                `);

            });
        },

        error: function () {
            $("#message").text("Unable to load tasks");
        }
    });
}

// Reload tasks when filter changes
$("#filter").on("change", loadTasks);

// PATCH request to update completed status
$("#taskList").on("change", ".task-check", function () {

    let checkbox = $(this);
    let id = checkbox.data("id");
    let completed = checkbox.is(":checked");

    $.ajax({
        url: `${API}/${id}`,
        method: "PATCH",
        contentType: "application/json",

        data: JSON.stringify({
            completed: completed
        }),

        success: loadTasks,

        error: function () {
            checkbox.prop("checked", !completed);
            $("#message").text("Task update failed");
        }
    });

});

loadTasks();