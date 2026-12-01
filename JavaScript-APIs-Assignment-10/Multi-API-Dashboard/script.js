const BASE = "http://localhost:3004";

async function loadDashboard() {

    try {

        // Load all three APIs simultaneously
        let [users, orders, products] = await Promise.all([

            fetch(`${BASE}/users`)
                .then(res => {
                    if (!res.ok) throw new Error();
                    return res.json();
                }),

            fetch(`${BASE}/orders`)
                .then(res => {
                    if (!res.ok) throw new Error();
                    return res.json();
                }),

            fetch(`${BASE}/products`)
                .then(res => {
                    if (!res.ok) throw new Error();
                    return res.json();
                })

        ]);

        document.getElementById("users").textContent = users.length;
        document.getElementById("orders").textContent = orders.length;
        document.getElementById("products").textContent = products.length;

    }
    catch (error) {

        document.getElementById("warning").textContent =
            "Some data could not be loaded.";

    }
    finally {

        document.getElementById("users").classList.remove("skeleton");
        document.getElementById("orders").classList.remove("skeleton");
        document.getElementById("products").classList.remove("skeleton");

    }
}

loadDashboard();