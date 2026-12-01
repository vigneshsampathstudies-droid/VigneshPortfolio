// Back to Top Button

const backToTop = document.getElementById("backToTop");

// Show button when scrolling down
window.onscroll = function () {

    if (document.documentElement.scrollTop > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }

};

// Scroll to the top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}