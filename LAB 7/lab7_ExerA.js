
/* =================================
   SECTION 1: AUTOMATIC SLIDESHOW
================================= */

let slideIndex = 0;

// Display slideshow images automatically
function showSlides() {

    let slides = document.getElementsByClassName("slide");

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Move to next slide
    slideIndex++;

    // Restart slideshow when reaching the end
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display current slide
    slides[slideIndex - 1].style.display = "block";

    // Change slide every 3 seconds
    setTimeout(showSlides, 3000);
}

// Start slideshow
showSlides();


/* =================================
   SECTION 2: REGISTRATION PROGRESS
================================= */

let progress = 0;

const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const progressBar = document.getElementById("bar");
const percentage = document.getElementById("percentage");
const message = document.getElementById("message");

// Join button event
joinBtn.addEventListener("click", function () {

    if (progress < 100) {

        progress += 10;

        // Update progress bar width
        progressBar.style.width = progress + "%";

        // Display percentage text
        percentage.textContent = progress + "%";

        // Check whether registration is full
        if (progress === 100) {

            message.textContent = "Registration full!";

            // Disable join button
            joinBtn.disabled = true;
        }
    }

});

// Reset button event
resetBtn.addEventListener("click", function () {

    progress = 0;

    // Reset progress bar
    progressBar.style.width = "0%";

    // Reset percentage text
    percentage.textContent = "0%";

    // Clear registration message
    message.textContent = "";

    // Enable join button again
    joinBtn.disabled = false;

});


/* =================================
   SECTION 3: FAQ COLLAPSIBLE
================================= */

// Select all FAQ buttons
const collapsibles = document.querySelectorAll(".collapsible");

// Add independent click event to each FAQ
collapsibles.forEach(function (button) {

    button.addEventListener("click", function () {

        // Find the answer belonging to this button
        const panel = this.nextElementSibling;

        // Toggle answer visibility
        if (panel.style.display === "block") {

            panel.style.display = "none";

        } else {

            panel.style.display = "block";

        }

    });

});
