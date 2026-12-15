// Wait until the DOM content is fully loaded before running script
document.addEventListener("DOMContentLoaded", function () {
    // Select all required form fields, progress bar fill, and progress text
    const formFields = document.querySelectorAll(".form-field");
    const progressBar = document.getElementById("progressBar");
    const progressText = document.getElementById("progressText");
    const membershipForm = document.getElementById("membershipForm");

    // Function to calculate and update progress bar percentage
    function updateProgress() {
        let filledCount = 0;

        // Loop through each field and check if it is not empty
        formFields.forEach(function (field) {
            if (field.value.trim() !== "") {
                filledCount++;
            }
        });

        // Each of the 4 fields contributes 25%
        const percentage = filledCount * 25;

        // Update width of the progress bar
        progressBar.style.width = percentage + "%";

        // Display percentage text, and add "Ready to submit!" at 100%
        if (percentage === 100) {
            progressText.textContent = "100% - Ready to submit!";
            progressText.style.color = "#27ae60";
        } else {
            progressText.textContent = percentage + "%";
            progressText.style.color = "#1a252f";
        }
    }

    // Add event listeners for real-time input and select changes
    formFields.forEach(function (field) {
        field.addEventListener("input", updateProgress);
        field.addEventListener("change", updateProgress);
    });

    // Optional confirmation alert on form submission
    membershipForm.addEventListener("submit", function (event) {
        event.preventDefault();
        alert("Thank you for joining KampusFit! Your membership registration has been received.");
        membershipForm.reset();
        updateProgress();
    });
});