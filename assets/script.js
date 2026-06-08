
$(document).ready(function() {
    $(".portfolio-image").hover(
        function() {
            $(this).addClass("scale-up");
        },
        function() {
            $(this).removeClass("scale-up");
        }
    );
});

$(function() {
    $(".tag").tooltip({
        track: true
    });
});

$(window).scroll(function() {
    if ($(this).scrollTop() > 300) {
        $("#topBtn").fadeIn();
    } else {
        $("#topBtn").fadeOut();
    }
});
$("#topBtn").click(function() {
    $("html, body").animate({
        scrollTop: 0
    }, 300);
});