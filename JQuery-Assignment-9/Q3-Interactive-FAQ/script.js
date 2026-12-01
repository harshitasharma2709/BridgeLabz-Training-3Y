
$(document).ready(function () {

    // Toggle answer when question is clicked
    $(".question").click(function () {
        $(this).next(".answer").slideToggle();
    });

    // Change question color on hover
    $(".question").hover(
        function () {
            $(this).css("color", "blue");
        },
        function () {
            $(this).css("color", "black");
        }
    );

    // Double-click to collapse all answers
    $(".question").dblclick(function () {
        $(".answer").slideUp();
    });

    // Highlight parent question when input gets focus
    $(".answer input").focus(function () {
        $(this).closest("article")
            .find(".question")
            .css("background-color", "lightyellow");
    });

    // Reset background when input loses focus
    $(".answer input").blur(function () {
        $(this).closest("article")
            .find(".question")
            .css("background-color", "");
    });

});
