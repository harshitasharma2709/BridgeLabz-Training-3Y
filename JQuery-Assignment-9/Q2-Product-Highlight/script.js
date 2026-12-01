
$(document).ready(function () {

    // Highlight product when clicked
    $(".product").click(function (event) {
        if ($(event.target).hasClass("favorite")) return;
        $(this).toggleClass("highlight");
    });

    // Show product details on hover
    $(".product").hover(
        function () {
            $(this).find(".details").show();
        },
        function () {
            $(this).find(".details").hide();
        }
    );

    // Toggle favorite selection
    $(".favorite").click(function () {
        $(this).toggleClass("selected");
        $(this).text(
            $(this).hasClass("selected") ? "♥ Favorite" : "♡ Favorite"
        );
    });

    // Apply style to discounted products using attribute selector
    $('[data-discount]:not([data-discount="0"])')
        .addClass("discount");

    // Alert if product is out of stock
    $(".product").click(function (event) {
        if ($(this).attr("data-stock") === "no" &&
            !$(event.target).hasClass("favorite")) {
            alert("This product is out of stock!");
        }
    });

});
