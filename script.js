document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");

    form.addEventListener("submit", function (event) {

        let valid = true;

        const name =
            document.getElementById("name");

        const email =
            document.getElementById("email");

        document.getElementById("nameError").textContent = "";
        document.getElementById("emailError").textContent = "";

        if (name.value.trim() === "") {

            document.getElementById("nameError").textContent =
                "Name is required.";

            valid = false;
        }

        if (
            !email.value.includes("@") ||
            !email.value.includes(".")
        ) {

            document.getElementById("emailError").textContent =
                "Please enter a valid email address.";

            valid = false;
        }

        if (!valid) {
            event.preventDefault();
        }
    });
});