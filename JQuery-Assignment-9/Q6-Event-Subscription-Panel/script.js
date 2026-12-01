
$(document).ready(function () {

    let subscribed = false;

    // Attach click event using on()
    $("#topics").on("click", "li", function () {
        $(this).toggleClass("selected");
        $(this).css("background-color",
            $(this).hasClass("selected") ? "lightblue" : "");
    });

    // Subscribe to notifications
    $("#subscribe").click(function () {
        subscribed = true;
        $("#message").text("Successfully subscribed! Notifications enabled.");
    });

    // Unsubscribe from notifications
    $("#unsubscribe").click(function () {
        subscribed = false;
        $("#message").text("Unsubscribed! Notifications disabled.");
    });

    // Dynamically add a new topic
    $("#add").click(function () {

        let topic = $("#newTopic").val().trim();

        if (topic === "") {
            alert("Please enter a topic");
            return;
        }

        $("#topics").append(`<li>${topic}</li>`);
        $("#newTopic").val("");

        $("#message").text("New topic added successfully.");
    });

    // Remove selected topic and detach its click event using off()
    $("#remove").click(function () {

        let selected = $("#topics li.selected");

        if (selected.length === 0) {
            $("#message").text("Select a topic first.");
            return;
        }

        selected.each(function () {
            $(this).off("click");
            $(this).remove();
        });

        $("#message").text("Selected topic removed.");
    });

});
