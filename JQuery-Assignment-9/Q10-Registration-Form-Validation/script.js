
$(document).ready(function () {

    // Validate registration form on submit
    $("#registerForm").submit(function (event) {

        event.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let password = $("#password").val();

        let valid = true;

        // Reset previous error styles
        $("input").css("border", "1px solid black");

        $("#message").text("");

        // Check name
        if (name === "") {

            $("#name").css("border", "2px solid red");
            valid = false;

        }

        // Check email format
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            $("#email").css("border", "2px solid red");
            valid = false;

        }

        // Check password minimum 8 characters
        if (password.length < 8) {

            $("#password").css("border", "2px solid red");
            valid = false;

        }

        // Show result
        if (valid) {

            $("#message")
                .css("color", "green")
                .text("Registration successful!");

            $("#registerForm")[0].reset();

        }
        else {

            $("#message")
                .css("color", "red")
                .text("Please correct the highlighted fields.");

        }

    });

});
