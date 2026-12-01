
$(document).ready(function () {

    // Filter courses in real time using keyup()
    $("#search").keyup(function () {

        let value = $(this).val().toLowerCase();
        let count = 0;

        $(".course").each(function () {

            let text = $(this).text();
            let lowerText = text.toLowerCase();

            // Show matching courses and hide others
            if (lowerText.includes(value)) {

                $(this).show();
                count++;

                // Highlight matching text using css()
                if (value !== "") {
                    let index = lowerText.indexOf(value);
                    let matched = text.substring(index, index + value.length);

                    $(this).html(
                        text.substring(0, index) +
                        `<span class="highlight">${matched}</span>` +
                        text.substring(index + value.length)
                    );
                } else {
                    $(this).text(text);
                }

            } else {
                $(this).hide();
            }

        });

        // Update matched course count
        $("#count").text(count);

    });

    // Reset course list
    $("#clear").click(function () {

        $("#search").val("");

        $(".course").show().each(function () {
            $(this).text($(this).text());
        });

        $("#count").text($(".course").length);

    });

});
