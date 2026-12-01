const API = "http://localhost:3006/users";

let form = document.getElementById("registerForm");
let message = document.getElementById("message");

form.addEventListener("submit", async function (event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();

    message.textContent = "Checking email...";

    try {

        // GET request: Check duplicate email
        let response = await axios.get(API, {
            params: {
                email: email
            }
        });

        if (response.data.length > 0) {

            message.textContent = "Email already registered.";
            return;

        }

        // POST request: Register new user
        await axios.post(API, {
            name: name,
            email: email
        });

        message.textContent = "Registration successful!";

        form.reset();

    }
    catch (error) {

        message.textContent = "Registration failed.";
        console.log(error);

    }

});