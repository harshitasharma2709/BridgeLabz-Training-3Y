const API = "http://localhost:3001/products";

let timer;

$("#search").on("input", function () {

    clearTimeout(timer);

    let value = $(this).val().trim();

    $("#loading").prop("hidden", false);
    $("#message").text("");
    $("#results").empty();

    timer = setTimeout(function () {

        $.ajax({
            url: API,
            method: "GET",
            data: { q: value },

            success: function (products) {

                $("#loading").prop("hidden", true);

                if (products.length === 0) {
                    $("#message").text("No products found");
                    return;
                }

                products.forEach(function (product) {

                    $("#results").append(`
                        <div>
                            <img src="${product.image}" width="120">
                            <h3>${product.name}</h3>
                            <p>Price: ₹${product.price}</p>
                        </div>
                    `);

                });
            },

            error: function () {
                $("#loading").prop("hidden", true);
                $("#message").text("Unable to load products");
            }
        });

    }, 250);

});