
(function ($) {

    // Version 1: Carousel slider rotation
    let slides = [
        "Slide 1",
        "Slide 2",
        "Slide 3",
        "Slide 4",
        "Slide 5"
    ];

    let index = 0;

    $("#next").click(function () {

        index = (index + 1) % slides.length;

        $("#slide").text(slides[index]);

    });

    // Version 1: Highlight active widget
    $(".widget").click(function () {

        $(".widget").removeClass("active");

        $(this).addClass("active");

    });

    // Version 2: Modal popup for notifications
    $("#openModal").click(function () {
        $("#modal").fadeIn();
    });

    $("#closeModal").click(function () {
        $("#modal").fadeOut();
    });

    // Version 2: Tooltip on hover
    $(".widget").hover(
        function () {
            $(this).attr("title", "Click to activate this widget");
        },
        function () {
            $(this).removeAttr("title");
        }
    );

})(jQuery);
