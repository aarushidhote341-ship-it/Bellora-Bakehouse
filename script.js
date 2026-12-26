"use strict";

// CUSTOM CAKE REQUEST FORM
const cakeForm = document.getElementById("cakeForm");

if (cakeForm) {
    cakeForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Thank you! Your cake request has been recorded in this demo. To place a real order, please contact the bakery directly.");

        cakeForm.reset();
    });
}

// PRELOADER
window.addEventListener("load", function() {
    const preloader = document.getElementById("preloader");

    if (preloader) {
        setTimeout(function() {
            preloader.style.display = "none";
        }, 3000);
    }
});
