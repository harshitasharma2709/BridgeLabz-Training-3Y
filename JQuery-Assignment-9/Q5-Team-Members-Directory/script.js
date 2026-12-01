
$(document).ready(function () {

    // Highlight direct reports of manager
    $(".manager").click(function () {
        $(this).siblings(".employee").toggleClass("highlight");
    });

    // Show contact details using next()
    $(".employee").hover(
        function () {
            $(this).children(".contact").show();
        },
        function () {
            $(this).children(".contact").hide();
        }
    );

    // Change background of department members using children()
    $(".department h3").click(function () {
        $(this).parent().children(".employee")
            .toggleClass("highlight");
    });

    // Select random employee and highlight siblings
    $("#random").click(function () {

        $(".employee").removeClass("highlight");

        let employees = $(".employee");
        let randomIndex = Math.floor(Math.random() * employees.length);

        let selected = employees.eq(randomIndex);

        selected.addClass("highlight");
        selected.siblings(".employee").addClass("highlight");

    });

    // Collapse or expand team using parent() and find()
    $("#collapse").click(function () {
        $(this).parent().find("#team").slideToggle();
    });

});
