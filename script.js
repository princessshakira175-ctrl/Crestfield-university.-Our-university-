
// DARK MODE
const themeButton = document.getElementById("themeToggle");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode";
    }
});


// APPLICATION FORM
const applicationForm = document.getElementById("applicationForm");

applicationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("fullName").value;
    const programme = document.getElementById("programme").value;

    document.getElementById("applicationMessage").textContent =
        "Thank you, " + name +
        ". Your application for " + programme +
        " has been received for this demonstration.";

    applicationForm.reset();
});


// CONTACT FORM
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    document.getElementById("contactMessage").textContent =
        "Thank you! Your enquiry has been received for this demonstration.";

    contactForm.reset();
});
