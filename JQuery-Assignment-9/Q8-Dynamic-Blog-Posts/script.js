
$(document).ready(function () {

    // Append a new post at the bottom
    $("#add").click(function () {

        let title = $("#postTitle").val().trim();

        if (title === "") {
            alert("Enter post title");
            return;
        }

        $("#posts").append(
            `<article class="post">${title}</article>`
        );

        $("#postTitle").val("");
    });

    // Prepend a featured post at the top
    $("#featured").click(function () {

        $("#posts").prepend(
            `<article class="post highlight">
                Featured Post: Welcome to our blog!
            </article>`
        );

    });

    // Remove the last post
    $("#remove").click(function () {
        $("#posts .post").last().remove();
    });

    // Add tags using before() and after()
    $("#tag").click(function () {

        let firstPost = $("#posts .post").first();

        firstPost.before("<p>Start of Blog Posts</p>");
        firstPost.after("<p>End of Featured Post</p>");

    });

    // Highlight posts containing specific keywords
    $("#highlight").click(function () {

        $(".post").each(function () {

            let text = $(this).text().toLowerCase();

            if (text.includes("javascript") ||
                text.includes("jquery")) {

                $(this).addClass("highlight");

            }

        });

    });

});
