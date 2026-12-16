// Contact form validation
document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const formNote = document.getElementById("formNote");

    if (name === "" || email === "") {
        alert("Please enter your Name and Email.");
        formNote.textContent = "";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        formNote.textContent = "";
        return;
    }

    if (message === "") {
        alert("Please enter your Message.");
        formNote.textContent = "";
        return;
    }

    alert("Thank you, " + name + "! Your message has been submitted successfully.");
    formNote.textContent = "Form validated successfully. (This demo does not send or store messages.)";
    this.reset();
});
