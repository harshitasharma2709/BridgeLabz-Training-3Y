
$(document).ready(function () {

    // Hide a specific banner
    $("#hide").click(function () {
        $(".banner").first().hide();
    });

    // Show all banners
    $("#show").click(function () {
        $(".banner").show();
    });

    // Slide banners up
    $("#slideUp").click(function () {
        $(".banner").slideUp();
    });

    // Slide banners down
    $("#slideDown").click(function () {
        $(".banner").slideDown();
    });

    // Fade out banners
    $("#fadeOut").click(function () {
        $(".banner").fadeOut();
    });

    // Fade in banners
    $("#fadeIn").click(function () {
        $(".banner").fadeIn();
    });

    // Automatically rotate banners every 5 seconds
    let current = 0;
    let banners = $(".banner");

    banners.hide().first().fadeIn();

    setInterval(function () {

        banners.eq(current).fadeOut(500);

        current = (current + 1) % banners.length;

        banners.eq(current).fadeIn(500);

    }, 5000);

});
