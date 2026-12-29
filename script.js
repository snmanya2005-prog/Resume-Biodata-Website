function showMessage() {
    alert("Welcome to my Resume and Bio-data Website!");
}

$(document).ready(function() {

    $("#contactForm").submit(function(event) {
        event.preventDefault();

        let name = $("#name").val();
        let email = $("#email").val();
        let message = $("#message").val();

        $("#result").html(
            "Thank you, " + $("<div>").text(name).html() +
            "! Your message has been received."
        );

        $("#result").css({
            "color": "green",
            "font-weight": "bold"
        });

        this.reset();
    });

});
